import { PERSON, PROFILES, SITE_DESCRIPTION, SITE_URL, plainText } from "@/data/site";
import { PAPERS_POSTED, WORDLE, papers } from "@/data/research";
import { blogs } from "@/data/blogs";
import { merged, mergedSearch, repos } from "@/data/open-source";
import { products } from "@/data/products";

export const dynamic = "force-static";

// The two products that Claude Opus 5.5 wrote end to end, as listed under "Fully vibe-coded" on the page.
const vibeCoded = [
    { name: "Roomform", url: "https://youtu.be/bKUN2KXDnZU", note: "upload a floor plan and get a furnished plan, interior renders, quantities and a rough budget" },
    { name: "Kalaam", url: "https://kalaam-arabic.vercel.app", note: "speak Arabic from day one with an AI voice tutor that explains in English or Hindi" },
];

const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

// A plain Markdown summary of the portfolio, in the llms.txt format, for assistants that answer questions about it.
function render() {
    return `# ${PERSON.name}

> ${SITE_DESCRIPTION}

${PERSON.summary} Papers list the author as ${PERSON.alternateNames[0]} (ORCID ${PERSON.orcid}). Based in ${PERSON.city}, ${PERSON.region}, ${PERSON.country}; studied at ${PERSON.college}. Open to full-time opportunities: ${PERSON.email}.

## Profiles

${list([
    `[Portfolio](${SITE_URL})`,
    `[GitHub](${PROFILES.github})`,
    `[LinkedIn](${PROFILES.linkedin})`,
    `[X](${PROFILES.x})`,
    `[Medium](${PROFILES.medium})`,
    `[Hugging Face](${PROFILES.huggingFace})`,
    `[YouTube](${PROFILES.youtube})`,
    `[ORCID](${PROFILES.orcid})`,
])}

## Research

${list([
    `[${WORDLE.title}](https://doi.org/${WORDLE.doi}): ${WORDLE.summary} [Live demo](${WORDLE.space}), [model](${WORDLE.model}), [model and data](${WORDLE.collection}), [code](${WORDLE.code}).`,
    ...papers.map((paper) => `[${paper.title}](https://aixiv.online/abs/${paper.id}) (aiXiv:${paper.id}, ${PAPERS_POSTED}, ${paper.field}; ${paper.check}): ${plainText(paper.summary)} [PDF](https://aixiv.online/pdf/${paper.id})${paper.doi ? `, [DOI ${paper.doi}](https://doi.org/${paper.doi})` : ""}.`),
    `All results, Lean proofs and checks: [novel-discoveries](https://github.com/Aafimalek/novel-discoveries).`,
])}

## Open source

${merged.length} pull requests merged into other projects:

${list(repos.map((repo) => `[${repo.project}](https://github.com/${repo.repo}): ${repo.about}. [${repo.count} merged pull requests](${mergedSearch(repo.repo)}).`))}

## Products and projects

${list([
    ...products.map((product) => `[${product.name}](${product.url}): ${plainText(product.description)}`),
    ...vibeCoded.map((project) => `[${project.name}](${project.url}): ${project.note}. Fully vibe-coded with Claude Opus 5.5.`),
    `More projects with demos and code: [${SITE_URL}/#projects](${SITE_URL}/#projects)`,
])}

## Writing

${list(blogs.map((blog) => `[${blog.title}](${blog.url}) (${blog.published}): ${plainText(blog.description)}`))}
`;
}

export function GET() {
    return new Response(render(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
