"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionWrapper } from "@/components/section-wrapper";
import { Marked } from "@/components/ui/marks";

type Repo = { project: string; repo: string; about: string; logo: string };
type MergedPr = { repo: Repo; number: number; title: string; merged: string; scope?: string };

const openEnv: Repo = {
    project: "OpenEnv",
    repo: "openenv/OpenEnv",
    about: "Interface library for RL post-training environments",
    logo: "https://avatars.githubusercontent.com/u/307196882?v=4",
};

const unsloth: Repo = {
    project: "Unsloth",
    repo: "unslothai/unsloth",
    about: "Unsloth Studio, a local UI to run and train models",
    logo: "https://avatars.githubusercontent.com/u/150920049?v=4",
};

// Pull requests the maintainers merged, newest first by merge time. Titles are shortened from the originals.
const merged: MergedPr[] = [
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

const repos = [openEnv, unsloth].map((repo) => ({ ...repo, count: merged.filter((pr) => pr.repo === repo).length }));
const mergedSearch = (repo: string) => `https://github.com/${repo}/pulls?q=is%3Apr+is%3Amerged+author%3AAafimalek`;

const INITIAL_DISPLAY_COUNT = 6;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const shortDate = (iso: string) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}`;
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Show where Aafi's pull requests were merged, then every merged pull request, newest first. */
export function OpenSource() {
    const [showAll, setShowAll] = useState(false);
    const shown = showAll ? merged : merged.slice(0, INITIAL_DISPLAY_COUNT);

    return (
        <SectionWrapper id="open-source" className="w-full pb-10">
            <h2>Open source</h2>
            <div className="contribution-intro">
                <p><Marked text={`I contribute to the ~AI tools~ and developer infrastructure I use: ((${merged.length})) pull requests merged so far.`} /></p>
                <a href="https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3AAafimalek" {...external}>
                    All merged pull requests <ArrowUpRight aria-hidden="true" size={16} />
                </a>
            </div>

            <div className="oss-repos">
                {repos.map((repo) => (
                    <a key={repo.repo} className="contribution-card oss-repo" href={mergedSearch(repo.repo)} {...external}>
                        <Image className="contribution-logo" src={repo.logo} alt="" width={56} height={56} />
                        <div className="contribution-copy">
                            <h3>{repo.project}</h3>
                            <p>{repo.about}</p>
                        </div>
                        <span className="oss-count">
                            <strong>{repo.count}</strong>
                            <span>merged</span>
                        </span>
                    </a>
                ))}
            </div>

            <div className="module-card oss-feed">
                <ol className="oss-list">
                    {shown.map((pr) => (
                        <li key={`${pr.repo.repo}#${pr.number}`}>
                            <a className="oss-row" href={`https://github.com/${pr.repo.repo}/pull/${pr.number}`} {...external}>
                                <Image className="oss-row-logo" src={pr.repo.logo} alt={pr.repo.project} title={pr.repo.project} width={40} height={40} />
                                <span className="oss-number">#{pr.number}</span>
                                <span className="oss-title">
                                    {pr.scope && <code>{pr.scope}</code>}
                                    {pr.title}
                                </span>
                                <time className="oss-date" dateTime={pr.merged}>{shortDate(pr.merged)}</time>
                            </a>
                        </li>
                    ))}
                </ol>
            </div>

            {merged.length > INITIAL_DISPLAY_COUNT && (
                <div className="flex justify-center mt-8">
                    <motion.button
                        type="button"
                        onClick={() => setShowAll(!showAll)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="product-visit px-8 py-3 text-xs font-medium transition-all"
                    >
                        {showAll ? "show less" : `see more (${merged.length - INITIAL_DISPLAY_COUNT} more)`}
                    </motion.button>
                </div>
            )}
        </SectionWrapper>
    );
}
