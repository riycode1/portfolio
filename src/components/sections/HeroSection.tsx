"use client";

import { motion } from "framer-motion";
import { Button } from "@/registry/new-york-v4/ui/button";
import { TypewriterText } from "@/components/animations/TypewriterText";
import { containerVariants, itemVariants } from "@/lib/animations";
import { ArrowDown, Mail, Github, Linkedin } from "lucide-react";

export function HeroSection() {
    const roles = [
        "IT Engineer",
        "Data Science Enthusiast",
        "Computer Science Educator",
        "Python Developer"
    ];

    return (
        <section id="hero" className="min-h-screen w-full flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="w-full max-w-6xl mx-auto">
                <motion.div
                    className="text-center w-full"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Name */}
                    <motion.h1
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4 leading-tight"
                        variants={itemVariants}
                    >
                        Riya Mishra
                    </motion.h1>

                    {/* Typewriter Role */}
                    <motion.div
                        className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-700 dark:text-gray-300 mb-6 h-16 sm:h-20 flex items-center justify-center px-4"
                        variants={itemVariants}
                    >
                        <TypewriterText texts={roles} delay={100} />
                    </motion.div>

                    {/* Location & Age */}
                    <motion.p
                        className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-6 sm:mb-8"
                        variants={itemVariants}
                    >
                        📍 Kathmandu, Nepal
                    </motion.p>

                    {/* Description */}
                    <motion.p
                        className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 sm:mb-12 max-w-4xl mx-auto leading-relaxed px-4"
                        variants={itemVariants}
                    >
                        Passionate IT Engineer with expertise in{" "}
                        <span className="text-blue-600 font-semibold">Data Science</span> and{" "}
                        <span className="text-purple-600 font-semibold">Python</span>.
                        Dedicated to empowering the next generation through{" "}
                        <span className="text-pink-600 font-semibold">Computer Science Education</span>.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 sm:mb-16 px-4"
                        variants={itemVariants}
                    >
                        <Button
                            size="lg"
                            className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-8 py-3 rounded-full transform hover:scale-105 transition-all duration-300"
                        >
                            <Mail className="mr-2 h-5 w-5" />
                            Get In Touch
                        </Button>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        className="flex justify-center gap-4 sm:gap-6 mb-12 px-4"
                        variants={itemVariants}
                    >
                        <motion.a
                            href="https://www.linkedin.com/in/riya-mishra-757b7718b/"
                            target="_blank"
                            className="p-3 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors duration-300"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label="LinkedIn Profile"
                        >
                            <Linkedin className="h-5 w-5 sm:h-6 sm:w-6" />
                        </motion.a>
                        <motion.a
                            href="https://github.com/riycode1"
                            target="_blank"
                            className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
                            whileHover={{ scale: 1.1, rotate: -5 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label="GitHub Profile"
                        >
                            <Github className="h-5 w-5 sm:h-6 sm:w-6" />
                        </motion.a>
                        <motion.a
                            href="mailto:me@riyamishra.com.np"
                            className="p-3 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400 hover:bg-purple-200 dark:hover:bg-purple-800 transition-colors duration-300"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label="Send Email"
                        >
                            <Mail className="h-5 w-5 sm:h-6 sm:w-6" />
                        </motion.a>
                    </motion.div>

                    {/* Scroll Indicator */}
                    <motion.div
                        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden sm:block"
                        variants={itemVariants}
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <ArrowDown className="h-6 w-6 text-gray-400" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
} 