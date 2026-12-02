// The research shown on the page, shared with the structured data and /llms.txt.

export const WORDLE = {
    title: "Five Letters, 270M Parameters: How Far Can a Tiny Language Model Go at Wordle?",
    summary:
        "Gemma 3 270M trained to play Wordle through text on free Kaggle GPUs. With word-level decoding it wins 97% of WordleBench games and 98.6% of TextArena games, for $0 of compute.",
    space: "https://huggingface.co/spaces/aafimalek2032/five-letters",
    collection: "https://huggingface.co/collections/aafimalek2032/five-letters-wordle-rl-6af332879e666b4001ede7ed",
    model: "https://huggingface.co/aafimalek2032/wordle-rl-gemma3-270m",
    code: "https://github.com/Aafimalek/wordle-rl",
    doi: "10.5281/zenodo.24116756",
    codeDoi: "10.5281/zenodo.24114970",
};

// Every preprint was posted to aiXiv on this day; the Zenodo copies carry their own DOIs.
export const PAPERS_POSTED = "2026-12-02";

type Paper = { id: string; doi?: string; field: string; check: string; title: string; summary: string };

// Author preprints from github.com/Aafimalek/novel-discoveries, in aiXiv order.
export const papers: Paper[] = [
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
