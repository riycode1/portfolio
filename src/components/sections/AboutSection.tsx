"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { containerVariants, itemVariants, slideInLeft, slideInRight } from "@/lib/animations";
import { GraduationCap, BookOpen, Heart, Code2 } from "lucide-react";

export function AboutSection() {
    const { ref, isInView } = useInView({ threshold: 0.3 });

    return (
        <section id="about" className="py-20 px-4" ref={ref}>
            <div className="max-w-6xl mx-auto">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="text-center mb-16"
                >
                    <motion.h2
                        className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
                        variants={itemVariants}
                    >
                        About Me
                    </motion.h2>
                    <motion.p
                        className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
                        variants={itemVariants}
                    >
                        A passionate technologist bridging the gap between innovation and education
                    </motion.p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Side - Personal Story */}
                    <motion.div
                        variants={slideInLeft}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        className="space-y-6"
                    >
                        <div className="prose prose-lg dark:prose-invert">
                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                I've always been fascinated by the intersection of technology and human potential.
                            </p>
                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                My journey began with a{" "}
                                <span className="text-blue-600 font-semibold">Bachelor's in Information Technology</span>,
                                where I discovered my passion for{" "}
                                <span className="text-pink-600 font-semibold">Data Science</span> and{" "}
                                <span className="text-purple-600 font-semibold">Python development</span>.
                            </p>
                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                <span className="text-indigo-600 font-semibold">Computer Science educator</span>.
                                For over two years, I've had the privilege of inspiring young minds in reputed schools,
                                making complex concepts accessible and exciting.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right Side - Key Highlights */}
                    <motion.div
                        variants={slideInRight}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        className="space-y-6"
                    >
                        <div className="grid gap-6">
                            <motion.div
                                className="flex items-start space-x-4 p-6 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/50 dark:to-purple-950/50 border border-blue-100 dark:border-blue-800"
                                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                            >
                                <div className="p-3 rounded-lg bg-blue-500 text-white">
                                    <GraduationCap className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                                        Academic Excellence
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Bachelor of Engineering in Information Technology from a prestigious institution
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                className="flex items-start space-x-4 p-6 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/50 dark:to-pink-950/50 border border-purple-100 dark:border-purple-800"
                                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                            >
                                <div className="p-3 rounded-lg bg-purple-500 text-white">
                                    <BookOpen className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                                        Teaching Experience
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        2+ years of inspiring students in Computer Science at reputed schools
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                className="flex items-start space-x-4 p-6 rounded-xl bg-gradient-to-r from-pink-50 to-red-50 dark:from-pink-950/50 dark:to-red-950/50 border border-pink-100 dark:border-pink-800"
                                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                            >
                                <div className="p-3 rounded-lg bg-pink-500 text-white">
                                    <Code2 className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                                        Technical Expertise
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Specialized in Data Science and Python with hands-on project experience
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                className="flex items-start space-x-4 p-6 rounded-xl bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-950/50 dark:to-blue-950/50 border border-indigo-100 dark:border-indigo-800"
                                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                            >
                                <div className="p-3 rounded-lg bg-indigo-500 text-white">
                                    <Heart className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                                        Passion for Impact
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Dedicated to using technology to create meaningful change in education
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
} 