"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { IconBrandGithub, IconFileText, IconPlayerPlay } from "@tabler/icons-react";
import { SiHuggingface } from "react-icons/si";
import { SectionWrapper } from "@/components/section-wrapper";
import { Marked } from "@/components/ui/marks";
import { SubsectionHead } from "@/components/ui/subsection-head";

const wordle = {
    links: [
        { label: "Play live", href: "https://huggingface.co/spaces/aafimalek2032/five-letters", icon: IconPlayerPlay },
        { label: "Model & data", href: "https://huggingface.co/collections/aafimalek2032/five-letters-wordle-rl-6af332879e666b4001ede7ed", icon: SiHuggingface },
        { label: "Code", href: "https://github.com/Aafimalek/wordle-rl", icon: IconBrandGithub },
        { label: "Paper", href: "https://doi.org/10.5281/zenodo.24116756", icon: IconFileText },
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

// Author preprints from github.com/Aafimalek/novel-discoveries, in aiXiv order.
const papers = [
    {
        id: "2612.00664",
        doi: "10.5281/zenodo.24724081",
        field: "Combinatorics",
        check: "Solved · Lean kernel proof",
        title: "The minimum size of a maximal partial arrangement of Euler’s 36 officers",
        summary: "The smallest maximal partial arrangement of Euler’s 36 officers has exactly ((18)) officers, settling the order-6 case.",
    },
    {
        id: "2612.00665",
        doi: "10.5281/zenodo.24741727",
        field: "Number theory",
        check: "Proof · Lean-checked",
        title: "A proof of Fink’s conjecture on recursive divisors",
        summary: "Proves Fink’s 2023 binomial-sum identity for recursive divisors, by direct counting and by formal power series.",
    },
    {
        id: "2612.00666",
        doi: "10.5281/zenodo.24741752",
        field: "Additive combinatorics",
        check: "Lower bound · Lean-checked",
        title: "A lower bound of 149 for nine separated subset sums",
        summary: "Nine reals with 1-separated subset sums need a largest element of at least 149. The integer optimum is 161.",
    },
    {
        id: "2612.00667",
        field: "Number theory",
        check: "Almost all n · Lean reductions",
        title: "Erdős Problems #385 and #430: the size of F(n)−n for almost all n",
        summary: "For almost all n, F(n) = n + (1 − o(1))√n. Whether F(n) > n for every large n is still open.",
    },
    {
        id: "2612.00668",
        doi: "10.5281/zenodo.24741786",
        field: "Combinatorics",
        check: "Gap theorem · Lean",
        title: "A gap above the n²/3 bound for maximal orthogonal partial Latin squares",
        summary: "A maximal orthogonal pair of order 3s can’t have exactly 3s² + 1 filled cells: a gap just above the bound.",
    },
    {
        id: "2612.00669",
        doi: "10.5281/zenodo.24741675",
        field: "Extremal set theory",
        check: "Partial result · Lean-checked",
        title: "Pair-block closure in the one-isolate case",
        summary: "A minimal counterexample to Frankl’s union-closed conjecture of height six with one isolate needs at least 14 forcing-star centers.",
    },
    {
        id: "2612.00670",
        doi: "10.5281/zenodo.24741704",
        field: "Order theory",
        check: "Partial result · Lean-checked",
        title: "Balanced pairs in two-arm poset branches",
        summary: "Two local conditions that guarantee a balanced pair, a step toward the 1/3–2/3 conjecture in width three.",
    },
    {
        id: "2612.00671",
        doi: "10.5281/zenodo.24741709",
        field: "Discrete geometry",
        check: "Kernel-checked",
        title: "A Lean verification of Heule’s 510-vertex unit-distance graph",
        summary: "Lean’s kernel confirms the graph needs ==five colours== and so the plane can’t be coloured with four.",
    },
];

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
