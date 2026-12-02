"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const SectionWrapper = ({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) => {
    return (
        <motion.section
            id={id}
            // A transform (not the y shorthand) runs on the compositor, so a section sliding in costs no repaints.
            initial={{ opacity: 0, transform: "translateY(16px)" }}
            whileInView={{ opacity: 1, transform: "translateY(0px)" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            viewport={{ once: true }}
            className={cn("linework-section scroll-mt-16", className)}
        >
            <div aria-hidden="true" className="linework-layer">
                <span className="linework-notch linework-notch-a" />
                <span className="linework-notch linework-notch-b" />
            </div>
            {children}
        </motion.section>
    );
};
