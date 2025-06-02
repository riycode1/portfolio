"use client";

import { motion } from "framer-motion";
import { floatingVariants } from "@/lib/animations";

export function AnimatedBackground() {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden">
            {/* Animated gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-blue-950 dark:via-purple-950 dark:to-pink-950 animate-gradient-shift" />

            {/* Floating geometric shapes */}
            <motion.div
                className="absolute top-20 left-20 w-20 h-20 rounded-full bg-blue-200/30 dark:bg-blue-800/30"
                variants={floatingVariants}
                animate="animate"
            />

            <motion.div
                className="absolute top-40 right-32 w-16 h-16 rotate-45 bg-purple-200/30 dark:bg-purple-800/30"
                variants={floatingVariants}
                animate="animate"
                transition={{ delay: 0.5 }}
            />

            <motion.div
                className="absolute bottom-32 left-1/4 w-12 h-12 rounded-full bg-pink-200/30 dark:bg-pink-800/30"
                variants={floatingVariants}
                animate="animate"
                transition={{ delay: 1 }}
            />

            <motion.div
                className="absolute bottom-20 right-20 w-24 h-24 rounded-lg bg-indigo-200/30 dark:bg-indigo-800/30"
                variants={floatingVariants}
                animate="animate"
                transition={{ delay: 1.5 }}
            />

            <motion.div
                className="absolute top-1/2 left-1/2 w-8 h-8 rotate-45 bg-teal-200/30 dark:bg-teal-800/30"
                variants={floatingVariants}
                animate="animate"
                transition={{ delay: 2 }}
            />
        </div>
    );
} 