/**
 * Stage gating. When false, Stage B only opens once every Stage A question is
 * solved, and Stage C once every Stage B question is solved. Set to true only
 * to review the whole app without solving each question, which disables the
 * three-stage progression.
 */
export const ALL_STAGES_UNLOCKED = false;

/**
 * Per-session override: slugs listed here have every stage open regardless of
 * progress, while the other sessions keep normal gating.
 */
export const UNGATED_SESSIONS: readonly string[] = ["privacy-economics-environment"];
