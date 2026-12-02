// The posts shown on the page, shared with the structured data and /llms.txt.

type Blog = { title: string; published: string; description: string; url: string; readTime: string; tags: string[]; cover: string };

export const blogs: Blog[] = [
    {
        title: "I Taught a 270M-Parameter Model to Play Wordle on Free GPUs",
        published: "2026-11-10",
        description:
            "Training Gemma 3 270M on free Kaggle GPUs, and why ==spelling, not strategy== was its real problem.",
        url: "https://medium.com/@aafimalek2023/i-taught-a-270m-parameter-model-to-play-wordle-on-free-gpus-its-problem-was-never-strategy-0930c0e10291",
        readTime: "21 min read",
        tags: ["Reinforcement Learning", "Gemma 3", "Small Models", "Kaggle"],
        cover: "/blogs/wordle.png",
    },
    {
        title: "How I Built Manimancer",
        published: "2026-03-28",
        description:
            "A ~technical deep dive~ into the product architecture, backend design, and AWS deployment path behind a prompt-to-animation system.",
        url: "https://medium.com/@aafimalek2023/how-i-built-manimancer-1858407e073e",
        readTime: "16 min read",
        tags: ["Product Architecture", "AWS", "Python", "AI"],
        cover: "/blogs/manimancer.png",
    },
    {
        title: "How I Built This T3.chat-Inspired AI Chat System",
        published: "2026-03-31",
        description:
            "A technical deep dive into the architecture, data flow, ==context pipeline==, and infrastructure decisions behind a full-stack AI chat application.",
        url: "https://medium.com/@aafimalek2023/how-i-built-this-t3-chat-inspired-ai-chat-system-16d63384ac77",
        readTime: "15 min read",
        tags: ["Next.js", "FastAPI", "LangGraph", "MongoDB"],
        cover: "/blogs/t3chat.png",
    },
];
