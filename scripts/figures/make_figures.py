#!/usr/bin/env python3
"""Generates the figures embedded in the DASC513 transparency room.

Run from the repo root:

    python3 scripts/figures/make_figures.py

Writes public/figures/baseline-tree.png, pdp-resp-rate.png and shap-waterfall.png.
Figure sizes are chosen so that 1 inch of figure is roughly 96 CSS pixels:
the images are displayed at about their natural size inside a reading pane,
so a 7 pt label stays legible rather than being scaled down to a smudge.
"""

from pathlib import Path

import matplotlib

matplotlib.use("Agg")

import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import FancyArrowPatch, FancyBboxPatch

OUT = Path(__file__).resolve().parents[2] / "public" / "figures"

INK = "#1f2937"
MUTED = "#4b5563"
RULE = "#9aa5b1"
INTERNAL_FILL = "#ffffff"
LEAF_YES = "#f6e3d3"  # deterioration
LEAF_NO = "#dbe9f6"  # no deterioration


def draw_tree() -> None:
    """A depth-3 CART tree laid out left to right, the way a tree export from
    an evaluation appendix reads: split, gini, sample count and class counts
    on every node, and the majority class at every leaf."""
    W, H = 7.5, 7.45
    fig = plt.figure(figsize=(W, H), dpi=200)
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_xlim(0, W)
    ax.set_ylim(0, H)
    ax.axis("off")

    box_w, box_h = 1.56, 1.18
    col_x = [0.87, 2.77, 4.67, 6.57]

    # key: (column, y-centre, head lines, body lines, fill)
    nodes = {
        "root": (0, 3.96, ["resp_rate_latest", "\u2264 24.0"],
                 ["gini = 0.43", "samples = 18,422", "value = [12,689, 5,733]"], INTERNAL_FILL),
        "obs": (1, 5.91, ["obs_count_last_4h", "\u2264 6.0"],
                ["gini = 0.31", "samples = 13,654", "value = [11,085, 2,569]"], INTERNAL_FILL),
        "spo2": (1, 2.01, ["spo2_min_12h", "\u2264 92.0"],
                 ["gini = 0.45", "samples = 4,768", "value = [1,604, 3,164]"], INTERNAL_FILL),
        "news2": (2, 3.07, ["news2_total_latest", "\u2264 6.0"],
                  ["gini = 0.44", "samples = 2,406", "value = [803, 1,603]"], INTERNAL_FILL),
        "l1": (2, 6.62, ["gini = 0.14"],
               ["samples = 9,840", "value = [9,112, 728]", "class = no deterioration"], LEAF_NO),
        "l2": (2, 5.20, ["gini = 0.50"],
               ["samples = 3,814", "value = [1,973, 1,841]", "class = no deterioration"], LEAF_NO),
        "l3": (3, 3.78, ["gini = 0.49"],
               ["samples = 980", "value = [560, 420]", "class = no deterioration"], LEAF_NO),
        "l4": (3, 2.36, ["gini = 0.28"],
               ["samples = 1,426", "value = [243, 1,183]", "class = deterioration"], LEAF_YES),
        "l5": (3, 0.94, ["gini = 0.45"],
               ["samples = 2,362", "value = [801, 1,561]", "class = deterioration"], LEAF_YES),
    }

    for key, (col, y, head, body, fill) in nodes.items():
        x = col_x[col]
        ax.add_patch(
            FancyBboxPatch(
                (x - box_w / 2, y - box_h / 2), box_w, box_h,
                boxstyle="round,pad=0,rounding_size=0.09",
                linewidth=1.0, edgecolor=RULE, facecolor=fill,
            )
        )
        # Centre the whole text block vertically inside the box: a leaf has a
        # one-line head, an internal node two, and both must sit in the middle
        # of the same box shape.
        head_h = 0.150 * len(head)
        body_h = 0.142 * len(body)
        block = head_h + 0.05 + body_h
        top = y + block / 2
        ax.text(
            x, top, "\n".join(head),
            ha="center", va="top", fontsize=7.9, fontweight="bold",
            color=INK, linespacing=1.3,
        )
        ax.text(
            x, top - head_h - 0.05, "\n".join(body),
            ha="center", va="top", fontsize=7.1, color=MUTED, linespacing=1.45,
        )

    edges = [
        ("root", "obs", "True"),
        ("root", "spo2", "False"),
        ("obs", "l1", "True"),
        ("obs", "l2", "False"),
        ("spo2", "news2", "True"),
        ("spo2", "l5", "False"),
        ("news2", "l3", "True"),
        ("news2", "l4", "False"),
    ]

    for parent, child, label in edges:
        pcol, py = nodes[parent][0], nodes[parent][1]
        ccol, cy = nodes[child][0], nodes[child][1]
        start = (col_x[pcol] + box_w / 2, py)
        end = (col_x[ccol] - box_w / 2, cy)
        ax.add_patch(
            FancyArrowPatch(
                start, end, arrowstyle="-|>", mutation_scale=9,
                linewidth=1.0, color=RULE, shrinkA=0, shrinkB=0,
            )
        )
        mx, my = (start[0] + end[0]) / 2, (start[1] + end[1]) / 2
        ax.text(mx, my, label, ha="center", va="center", fontsize=6.9,
                style="italic", color=MUTED,
                bbox=dict(boxstyle="round,pad=0.16", fc="white", ec="none"))

    fig.savefig(OUT / "baseline-tree.png", facecolor="white")
    plt.close(fig)


def _fake_pdp():
    """A partial dependence curve computed the way a real one is, on fake data.

    A toy 'forest' (70 random stumps on respiratory rate, a few of them
    negative, so the response is stepwise and not perfectly monotone) is
    combined with two other features and an interaction. The PDP then sets
    every one of 2,500 fake patients' respiratory rate to each value on the
    grid in turn and averages the model's answers, exactly as /pdp would.
    Returns (grid, pdp, observed respiratory rates)."""
    rng = np.random.default_rng(6)
    n, K = 2500, 70
    rr_obs = np.clip(rng.gamma(shape=28, scale=0.62, size=n), 8, 40)
    z1 = rng.normal(size=n)
    z2 = rng.normal(size=n)
    thr = np.clip(rng.normal(27, 5.0, K), 9, 38)
    w = rng.gamma(2.0, 1.0, K)
    w = w / w.sum()
    sign = np.where(rng.random(K) < 0.18, -1.0, 1.0)

    def model(r):
        steps = (r[:, None] > thr[None, :]).astype(float)
        g = (steps * (w * sign)[None, :]).sum(axis=1)
        lin = -2.2 + 7 * g * (1 + 0.25 * z1) + 0.5 * z1 + 0.3 * z2
        return 1 / (1 + np.exp(-lin))

    grid = np.arange(8, 41)
    pdp = np.array([model(np.full(n, float(r))).mean() for r in grid])
    return grid, pdp, rr_obs


def draw_pdp() -> None:
    """Partial dependence of the predicted 12-hour risk on respiratory rate,
    computed from fake data (see _fake_pdp), with a rug of where the fake
    cohort's respiratory rates actually lie."""
    grid, risk, rr_obs = _fake_pdp()

    fig, ax = plt.subplots(figsize=(5.6, 3.6), dpi=240)
    fig.subplots_adjust(left=0.145, right=0.975, top=0.96, bottom=0.155)

    ax.plot(grid, risk, color="#1f4e79", linewidth=1.8, marker="o",
            markersize=3.6, solid_capstyle="round")
    ax.axhline(0.60, color="#7a869a", linestyle=(0, (4, 3)), linewidth=1.3)
    ax.text(8.6, 0.625, "orange alert threshold (0.60)",
            fontsize=9.5, color=MUTED, va="bottom")
    ax.plot(rr_obs, np.full_like(rr_obs, 0.012), "|", color="#7a869a",
            markersize=6, markeredgewidth=0.5, alpha=0.5)

    ax.set_xlim(8, 40)
    ax.set_ylim(0, 1)
    ax.set_xticks(range(8, 41, 4))
    ax.set_yticks(np.arange(0, 1.01, 0.2))
    ax.set_xlabel("resp_rate_latest (breaths per minute)", fontsize=11.5, color=INK)
    ax.set_ylabel("Partial dependence (predicted risk)", fontsize=11.5, color=INK)
    ax.tick_params(colors=MUTED, labelsize=10, length=3.5)
    ax.grid(True, which="major", color="#dfe3e8", linewidth=1.0)
    ax.set_axisbelow(True)
    for side in ("top", "right"):
        ax.spines[side].set_visible(False)
    for side in ("left", "bottom"):
        ax.spines[side].set_color("#b6bec8")

    fig.savefig(OUT / "pdp-resp-rate.png", facecolor="white")
    plt.close(fig)


def draw_waterfall() -> None:
    """SHAP waterfall for the fatal 04:10 prediction: the baseline E[f(X)] at
    the bottom, each feature's contribution stacked on it in order of size,
    and the model's actual output f(x) at the top."""
    base, pred = 0.12, 0.71
    rows = [  # (label, contribution), largest |value| first
        ("5 = obs_count_last_4h", 0.19),
        ("27 = resp_rate_latest", 0.17),
        ("35 = time_since_last_obs", 0.09),
        ("90 = spo2_min_12h", 0.08),
        ("D-07 = recording_device_id", 0.05),
        ("21 = heart_rate_variability_6h", -0.04),
        ("8 = news2_total_latest", 0.04),
        ("333 other features", 0.01),
    ]
    assert abs(base + sum(v for _, v in rows) - pred) < 1e-9
    pos, neg = "#d1495b", "#2f6fb0"

    fig, ax = plt.subplots(figsize=(7.2, 4.6), dpi=240)
    fig.subplots_adjust(left=0.37, right=0.965, top=0.9, bottom=0.14)

    n = len(rows)
    level = base
    for i, (label, v) in enumerate(reversed(rows)):  # smallest first, at the bottom
        y = i
        left = level if v >= 0 else level + v
        ax.barh(y, abs(v), left=left, height=0.62,
                color=pos if v >= 0 else neg, edgecolor="none")
        ax.plot([level, level], [y - 0.31 - 0.38, y - 0.31], color=RULE,
                linewidth=0.9, linestyle=(0, (2, 2)), zorder=0)
        level += v
        txt = f"{v:+.2f}"
        if abs(v) >= 0.085:
            ax.text(left + abs(v) / 2, y, txt, ha="center", va="center",
                    color="white", fontsize=10, fontweight="bold")
        else:
            ax.text(left + abs(v) + 0.008, y, txt, ha="left", va="center",
                    color=pos if v >= 0 else neg, fontsize=10, fontweight="bold")

    ax.set_yticks(range(n))
    ax.set_yticklabels([label for label, _ in reversed(rows)], fontsize=10, color=INK)
    ax.set_xlim(0.0, 0.8)
    ax.set_ylim(-0.7, n - 0.35)
    ax.set_xticks(np.arange(0, 0.81, 0.1))
    ax.tick_params(axis="x", colors=MUTED, labelsize=9.5, length=3.5)
    ax.tick_params(axis="y", length=0)
    ax.set_xlabel("Predicted deterioration risk", fontsize=11, color=INK)
    ax.grid(True, axis="x", color="#e5e8ec", linewidth=0.9)
    ax.set_axisbelow(True)
    for side in ("top", "right", "left"):
        ax.spines[side].set_visible(False)
    ax.spines["bottom"].set_color("#b6bec8")

    ax.axvline(base, color=MUTED, linestyle=(0, (4, 3)), linewidth=1.1, ymax=1)
    ax.axvline(pred, color=MUTED, linestyle=(0, (4, 3)), linewidth=1.1, ymax=1)
    ax.text(base, n - 0.28, f"E[f(X)] = {base:.2f}", ha="center", va="bottom",
            fontsize=10, color=INK)
    ax.text(pred, n - 0.28, f"f(x) = {pred:.2f}", ha="center", va="bottom",
            fontsize=10, color=INK)

    fig.savefig(OUT / "shap-waterfall.png", facecolor="white")
    plt.close(fig)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    draw_tree()
    draw_pdp()
    draw_waterfall()
    print("wrote", OUT / "baseline-tree.png")
    print("wrote", OUT / "pdp-resp-rate.png")
    print("wrote", OUT / "shap-waterfall.png")
