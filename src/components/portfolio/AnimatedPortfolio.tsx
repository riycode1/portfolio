"use client";

import { motion } from "framer-motion";
import { AnimatedBackground } from "@/components/animations/AnimatedBackground";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Navigation } from "@/components/layout/Navigation";
import { pageVariants } from "@/lib/animations";

export function AnimatedPortfolio() {
    return (
        <motion.div
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
            className="min-h-screen w-full overflow-x-hidden"
        >
            <AnimatedBackground />
            <Navigation />
            <main className="w-full">
                <div className="w-full max-w-none">
                    <HeroSection />
                    <AboutSection />
                    <SkillsSection />
                    <ContactSection />
                </div>
            </main>
        </motion.div>
    );
} 