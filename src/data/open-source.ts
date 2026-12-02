// Pull requests merged into other people's projects, shared with /llms.txt.

export type Repo = { project: string; repo: string; about: string; logo: string };
export type MergedPr = { repo: Repo; number: number; title: string; merged: string; scope?: string };

export const openEnv: Repo = {
    project: "OpenEnv",
    repo: "openenv/OpenEnv",
    about: "Interface library for RL post-training environments",
    logo: "https://avatars.githubusercontent.com/u/307196882?v=4",
};

export const unsloth: Repo = {
    project: "Unsloth",
    repo: "unslothai/unsloth",
    about: "Unsloth Studio, a local UI to run and train models",
    logo: "https://avatars.githubusercontent.com/u/150920049?v=4",
};

// Pull requests the maintainers merged, newest first by merge time. Titles are shortened from the originals.
export const merged: MergedPr[] = [
    { repo: openEnv, number: 1697, scope: "pelican_svg_env", title: "Say “an octopus” and “an axolotl” in prompts and judge questions", merged: "2026-11-23" },
    { repo: unsloth, number: 18098, scope: "studio", title: "Separate gallery images when prompts change", merged: "2026-11-23" },
    { repo: openEnv, number: 1696, scope: "coding_tools_env", title: "Reject an empty old_string in edit and multi_edit", merged: "2026-11-23" },
    { repo: openEnv, number: 1695, scope: "chess_env", title: "Let the opponent move first when a custom FEN gives it the move", merged: "2026-11-23" },
    { repo: openEnv, number: 1694, scope: "maze_env", title: "Score an out-of-range action as an invalid move instead of raising", merged: "2026-11-23" },
    { repo: openEnv, number: 1689, scope: "kernrl", title: "Fail the correctness check when the output shape differs", merged: "2026-11-23" },
    { repo: openEnv, number: 1688, scope: "agent_world_model_env", title: "Classify HTTP tool errors by status, not the app’s message", merged: "2026-11-23" },
    { repo: openEnv, number: 1687, scope: "dipg_safety_env", title: "Load datasets with blank lines and plain JSON answers", merged: "2026-11-23" },
    { repo: openEnv, number: 1686, scope: "repl_env", title: "Give an empty answer no partial credit in FuzzyMatchRubric", merged: "2026-11-23" },
    { repo: unsloth, number: 18290, scope: "studio", title: "Remember MCP servers per project", merged: "2026-11-23" },
    { repo: openEnv, number: 1656, scope: "maze_env", title: "Accept start_cell as a JSON list in reset", merged: "2026-11-20" },
    { repo: openEnv, number: 1655, scope: "snake_env", title: "Honor reset(seed) and episode_id", merged: "2026-11-20" },
    { repo: openEnv, number: 1654, scope: "atari_env", title: "Honor reset(seed) and episode_id", merged: "2026-11-20" },
    { repo: openEnv, number: 1651, scope: "openspiel_env", title: "Honor reset(seed) and episode_id", merged: "2026-11-20" },
    { repo: openEnv, number: 1649, scope: "envs", title: "Honor reset(seed) and episode_id in connect4_env and grid_world_env", merged: "2026-11-20" },
    { repo: openEnv, number: 1650, scope: "envs", title: "Honor reset(seed) and episode_id in finrl_env and git_env", merged: "2026-11-20" },
    { repo: openEnv, number: 1645, scope: "finqa_env", title: "Keep thousands separators inside multi-value answers", merged: "2026-11-18" },
    { repo: openEnv, number: 1648, scope: "chess_env", title: "Honor reset(seed) and episode_id", merged: "2026-11-18" },
    { repo: unsloth, number: 17213, scope: "studio", title: "Toggle desktop fullscreen with F11", merged: "2026-11-12" },
    { repo: unsloth, number: 17125, scope: "studio", title: "Align the cached GGUF picker size", merged: "2026-11-10" },
    { repo: unsloth, number: 16462, scope: "studio", title: "Show image generation time", merged: "2026-11-03" },
    { repo: unsloth, number: 15780, scope: "studio", title: "Fix OpenCode Go session headers", merged: "2026-10-28" },
    { repo: unsloth, number: 15421, scope: "studio", title: "Reject standalone GGUF adapters before model teardown", merged: "2026-10-28" },
];

export const repos = [openEnv, unsloth].map((repo) => ({ ...repo, count: merged.filter((pr) => pr.repo === repo).length }));
export const mergedSearch = (repo: string) => `https://github.com/${repo}/pulls?q=is%3Apr+is%3Amerged+author%3AAafimalek`;
