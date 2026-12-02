"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { IconBrandGithub, IconFileText, IconPlayerPlay } from "@tabler/icons-react";
import { SiHuggingface } from "react-icons/si";
import { SectionWrapper } from "@/components/section-wrapper";
import { Marked } from "@/components/ui/marks";
import { SubsectionHead } from "@/components/ui/subsection-head";
import { WORDLE, papers } from "@/data/research";

const wordle = {
    links: [
        { label: "Play live", href: WORDLE.space, icon: IconPlayerPlay },
        { label: "Model & data", href: WORDLE.collection, icon: SiHuggingface },
        { label: "Code", href: WORDLE.code, icon: IconBrandGithub },
        { label: "Paper", href: `https://doi.org/${WORDLE.doi}`, icon: IconFileText },
    ],
    // Win rates use word-level decoding, as in the repository's results table.
    stats: [
        { label: "Parameters", value: "270M" },
        { label: "WordleBench", value: "97%" },
        { label: "TextArena", value: "98.6%" },
        { label: "Compute", value: "$0" },
    ],
    // The final model's game for BATON, as shown in the paper: G is green, Y is yellow, X is grey.
    board: [
        ["CRATE", "XXYYX"],
        ["TAILS", "YGXXX"],
        ["GAMUT", "XGXXY"],
        ["BATON", "GGGGG"],
    ],
};


const INITIAL_PAPER_COUNT = 4;
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Draw one finished Wordle game as coloured tiles. */
function WordleBoard() {
    return (
        <figure className="wordle-board" aria-label="The final model's game for BATON: CRATE, TAILS, GAMUT, then BATON, won in four guesses.">
            <div className="wordle-rows" aria-hidden="true">
                {wordle.board.map(([word, clues]) => (
                    <div key={word} className="wordle-row">
                        {[...word].map((letter, index) => (
                            <span key={index} className="wordle-tile" data-clue={clues[index]}>{letter}</span>
                        ))}
                    </div>
                ))}
            </div>
            <figcaption>Final model · BATON in 4</figcaption>
        </figure>
    );
}

/** Present the Wordle model and the mathematics preprints, each with every place to read or run it. */
export function Research() {
    const [showAll, setShowAll] = useState(false);
    const shownPapers = showAll ? papers : papers.slice(0, INITIAL_PAPER_COUNT);

    return (
        <SectionWrapper id="research" className="w-full pb-10">
            <h2>Research</h2>
            <div className="contribution-intro">
                <p><Marked text="A tiny model trained on free GPUs, and ~checkable results~ on open problems in mathematics." /></p>
                <a href="https://github.com/Aafimalek/novel-discoveries" {...external}>
                    novel-discoveries <ArrowUpRight aria-hidden="true" size={16} />
                </a>
            </div>

            <article className="module-card product-glass research-feature">
                <div className="research-feature-copy">
                    <span className="contribution-project">Hugging Face <span>model, data and live demo</span></span>
                    <h3>Five Letters, 270M Parameters</h3>
                    <p>
                        <Marked text="Gemma 3 270M trained to play Wordle through text on free Kaggle GPUs, where ==spelling, not strategy== was the real problem. Win rates below use word-level decoding." />
                    </p>
                    <dl className="research-stats">
                        {wordle.stats.map((stat) => (
                            <div key={stat.label}>
                                <dt>{stat.label}</dt>
                                <dd>{stat.value}</dd>
                            </div>
                        ))}
                    </dl>
                    <div className="research-actions">
                        {wordle.links.map(({ label, href, icon: Icon }) => (
                            <a key={label} className="product-visit inline-flex items-center gap-2 px-3 py-2 text-xs font-medium transition" href={href} {...external}>
                                <Icon className="h-4 w-4" aria-hidden="true" />
                                {label}
                            </a>
                        ))}
                    </div>
                </div>
                <WordleBoard />
            </article>

            <SubsectionHead title="Mathematics preprints" note="aiXiv · Zenodo" />
            <div className="paper-grid">
                {shownPapers.map((paper) => (
                    <article key={paper.id} className="module-card paper-card">
                        <span className="contribution-project">aiXiv:{paper.id} <span>{paper.field}</span></span>
                        <h3>
                            <a href={`https://aixiv.online/abs/${paper.id}`} {...external}>{paper.title}</a>
                        </h3>
                        <p><Marked text={paper.summary} /></p>
                        <div className="paper-foot">
                            <span className="stack-chip">{paper.check}</span>
                            <div className="paper-links">
                                <a className="product-visit paper-link" href={`https://aixiv.online/abs/${paper.id}`} {...external}>aiXiv <ArrowUpRight aria-hidden="true" size={13} /></a>
                                <a className="product-visit paper-link" href={`https://aixiv.online/pdf/${paper.id}`} {...external}>PDF <ArrowUpRight aria-hidden="true" size={13} /></a>
                                {paper.doi && (
                                    <a className="product-visit paper-link" href={`https://doi.org/${paper.doi}`} {...external} title={`Zenodo DOI ${paper.doi}`}>DOI <ArrowUpRight aria-hidden="true" size={13} /></a>
                                )}
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {papers.length > INITIAL_PAPER_COUNT && (
                <div className="flex justify-center mt-8">
                    <motion.button
                        type="button"
                        onClick={() => setShowAll(!showAll)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="product-visit px-8 py-3 text-xs font-medium transition-all"
                    >
                        {showAll ? "show less" : `see more (${papers.length - INITIAL_PAPER_COUNT} more)`}
                    </motion.button>
                </div>
            )}
        </SectionWrapper>
    );
}
