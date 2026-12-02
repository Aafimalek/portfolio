"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionWrapper } from "@/components/section-wrapper";
import { Marked } from "@/components/ui/marks";
import { merged, mergedSearch, repos } from "@/data/open-source";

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
