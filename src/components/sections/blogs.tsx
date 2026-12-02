"use client";
import React, { useState } from "react";
import { SectionWrapper } from "@/components/section-wrapper";
import { Marked } from "@/components/ui/marks";
import { GlowCard } from "@/components/ui/glow-card";
import { CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { IconArrowUpRight, IconClock, IconBrandMedium } from "@tabler/icons-react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { blogs } from "@/data/blogs";


const INITIAL_DISPLAY_COUNT = 2;

/** Show the newest posts and reveal the rest when requested, like the projects above. */
export const Blogs = () => {
    const [showAll, setShowAll] = useState(false);
    const displayedBlogs = showAll ? blogs : blogs.slice(0, INITIAL_DISPLAY_COUNT);

    return (
        <SectionWrapper id="blogs" className="pb-10 w-full">
            <h2>Blogs</h2>
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                {displayedBlogs.map((blog, index) => (
                    <motion.div
                        key={blog.title}
                        initial={{ opacity: 0, transform: "translateY(20px)" }}
                        whileInView={{ opacity: 1, transform: "translateY(0px)" }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <Link href={blog.url} target="_blank" className="block h-full group">
                            <GlowCard className="h-full flex flex-col p-0 overflow-hidden">
                                <div className="relative w-full aspect-2/1 overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                                    <Image
                                        src={blog.cover}
                                        alt={blog.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                                    />
                                    <div className="absolute top-3 right-3">
                                        <div className="flex items-center gap-1.5 rounded-[.5rem] px-2.5 py-1 bg-black/60 text-white text-[11px] font-medium">
                                            <IconBrandMedium className="h-3.5 w-3.5" />
                                            Medium
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col flex-1 p-4">
                                    <CardHeader className="p-0">
                                        <div className="flex justify-between items-start gap-2">
                                            <CardTitle className="text-base font-semibold text-left flex items-center gap-2 group-hover:underline decoration-neutral-500 underline-offset-4">
                                                {blog.title}
                                                <IconArrowUpRight className="h-4 w-4 shrink-0 text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                                            </CardTitle>
                                        </div>
                                        <CardDescription className="mt-2 text-left text-sm leading-relaxed">
                                            <Marked text={blog.description} />
                                        </CardDescription>
                                    </CardHeader>

                                    <CardContent className="p-0 mt-auto pt-4">
                                        <div className="flex flex-wrap gap-2 mb-3">
                                            {blog.tags.map((tag) => (
                                                <span key={tag} className="stack-chip lowercase">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                        <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                                            <IconClock className="h-3.5 w-3.5" />
                                            {blog.readTime}
                                        </div>
                                    </CardContent>
                                </div>
                            </GlowCard>
                        </Link>
                    </motion.div>
                ))}
            </div>

            {blogs.length > INITIAL_DISPLAY_COUNT && (
                <motion.div
                    className="flex justify-center mt-8"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <motion.button
                        type="button"
                        onClick={() => setShowAll(!showAll)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="product-visit px-8 py-3 text-xs font-medium transition-all"
                    >
                        {showAll ? "show less" : `see more (${blogs.length - INITIAL_DISPLAY_COUNT} more)`}
                    </motion.button>
                </motion.div>
            )}
        </SectionWrapper>
    );
};
