// Facts about the site and its owner, shared by the metadata, the structured data and /llms.txt.

export const SITE_URL = "https://aafi.vercel.app";
export const SITE_TITLE = "Aafi Malek | AI/ML Engineer – LLM Agents, RAG & Voice AI";
export const SITE_DESCRIPTION =
    "Aafi Malek is an AI/ML engineer in Ahmedabad building LLM agents, GraphRAG and voice AI, with merged open-source work and Lean-checked math preprints.";

export const PERSON = {
    name: "Aafi Malek",
    alternateNames: ["Aafi Khan Malek", "Aafikhan Malek", "Aafi khan Malek"],
    jobTitle: "AI/ML Engineer",
    employer: "DatumQuest",
    email: "aafimalek2023@gmail.com",
    orcid: "0009-0008-3211-5028",
    city: "Ahmedabad",
    region: "Gujarat",
    country: "India",
    college: "L.D. College Of Engineering",
    summary:
        "AI/ML engineer at DatumQuest since January 2026, building Python LLM applications, multi-agent workflows on LangGraph, Google ADK and MCP, enterprise RAG and GraphRAG, and real-time voice AI.",
};

// Profiles that belong to the same person, so search and answer engines can join them into one entity.
export const PROFILES = {
    github: "https://github.com/Aafimalek",
    linkedin: "https://linkedin.com/in/aafi-malek",
    x: "https://x.com/aafimalek2032",
    medium: "https://medium.com/@aafimalek2023",
    huggingFace: "https://huggingface.co/aafimalek2032",
    youtube: "https://www.youtube.com/@aafimalek",
    orcid: `https://orcid.org/${PERSON.orcid}`,
};

export const KNOWS_ABOUT = [
    "Large language models",
    "AI agents",
    "Multi-agent systems",
    "LangGraph",
    "Model Context Protocol",
    "Retrieval-augmented generation",
    "GraphRAG",
    "Voice AI",
    "Reinforcement learning",
    "LLM evaluation and observability",
    "Lean 4",
    "Formal verification",
    "Combinatorics",
    "Python",
    "FastAPI",
    "TypeScript",
    "Next.js",
];

/** Remove the page's highlight markers (~squiggle~, ==brush==, ((circle))) so the text reads plainly elsewhere. */
export const plainText = (text: string) =>
    text.replace(/~([^~]+)~/g, "$1").replace(/==([^=]+)==/g, "$1").replace(/\(\(([^)]+)\)\)/g, "$1");
