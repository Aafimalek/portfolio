import { KNOWS_ABOUT, PERSON, PROFILES, SITE_DESCRIPTION, SITE_TITLE, SITE_URL, plainText } from "@/data/site";
import { PAPERS_POSTED, WORDLE, papers } from "@/data/research";
import { blogs } from "@/data/blogs";

const personId = `${SITE_URL}/#person`;
const websiteId = `${SITE_URL}/#website`;
const pageId = `${SITE_URL}/#profile`;
const person = { "@id": personId };
const doi = (value: string) => ({ "@type": "PropertyValue", propertyID: "DOI", value, url: `https://doi.org/${value}` });

// One connected graph: the person, the site, the page about them, and the work it lists.
// Answer engines join these by @id, so a paper's author, a post's author and the profile are one entity.
const graph = [
    {
        "@type": "Person",
        "@id": personId,
        name: PERSON.name,
        alternateName: PERSON.alternateNames,
        jobTitle: PERSON.jobTitle,
        description: PERSON.summary,
        url: SITE_URL,
        image: `${SITE_URL}/profile_picture.jpg`,
        email: `mailto:${PERSON.email}`,
        sameAs: Object.values(PROFILES),
        identifier: { "@type": "PropertyValue", propertyID: "ORCID", value: PERSON.orcid, url: PROFILES.orcid },
        worksFor: { "@type": "Organization", name: PERSON.employer },
        address: { "@type": "PostalAddress", addressLocality: PERSON.city, addressRegion: PERSON.region, addressCountry: PERSON.country },
        alumniOf: {
            "@type": "CollegeOrUniversity",
            name: PERSON.college,
            address: { "@type": "PostalAddress", addressLocality: PERSON.city, addressRegion: PERSON.region, addressCountry: PERSON.country },
        },
        knowsAbout: KNOWS_ABOUT,
    },
    {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: "Aafi Malek",
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: person,
    },
    {
        "@type": "ProfilePage",
        "@id": pageId,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        mainEntity: person,
        about: person,
        primaryImageOfPage: `${SITE_URL}/og-banner.jpg`,
        dateModified: new Date().toISOString(),
    },
    ...papers.map((paper) => ({
        "@type": "ScholarlyArticle",
        "@id": `https://aixiv.online/abs/${paper.id}`,
        headline: paper.title,
        name: paper.title,
        abstract: plainText(paper.summary),
        about: paper.field,
        author: person,
        datePublished: PAPERS_POSTED,
        url: `https://aixiv.online/abs/${paper.id}`,
        ...(paper.doi ? { sameAs: [`https://doi.org/${paper.doi}`] } : {}),
        identifier: [{ "@type": "PropertyValue", propertyID: "aiXiv", value: paper.id }, ...(paper.doi ? [doi(paper.doi)] : [])],
        associatedMedia: { "@type": "MediaObject", contentUrl: `https://aixiv.online/pdf/${paper.id}`, encodingFormat: "application/pdf" },
        isAccessibleForFree: true,
        inLanguage: "en",
    })),
    {
        "@type": "ScholarlyArticle",
        "@id": `https://doi.org/${WORDLE.doi}`,
        headline: WORDLE.title,
        name: WORDLE.title,
        abstract: WORDLE.summary,
        about: "Reinforcement learning for small language models",
        author: person,
        url: `https://doi.org/${WORDLE.doi}`,
        identifier: doi(WORDLE.doi),
        isAccessibleForFree: true,
        inLanguage: "en",
    },
    {
        "@type": "SoftwareSourceCode",
        "@id": WORDLE.code,
        name: "wordle-rl",
        description: WORDLE.summary,
        codeRepository: WORDLE.code,
        programmingLanguage: "Python",
        license: "https://www.apache.org/licenses/LICENSE-2.0",
        author: person,
        identifier: doi(WORDLE.codeDoi),
        sameAs: [WORDLE.model, WORDLE.space],
        subjectOf: { "@id": `https://doi.org/${WORDLE.doi}` },
    },
    ...blogs.map((blog) => ({
        "@type": "BlogPosting",
        "@id": blog.url,
        headline: blog.title,
        description: plainText(blog.description),
        url: blog.url,
        mainEntityOfPage: blog.url,
        datePublished: blog.published,
        image: `${SITE_URL}${blog.cover}`,
        keywords: blog.tags.join(", "),
        author: person,
        inLanguage: "en",
    })),
];

/** Describe the person, the site and their published work for search and answer engines. */
export function JsonLd() {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }}
        />
    );
}
