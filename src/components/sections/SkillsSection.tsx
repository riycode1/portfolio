"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { containerVariants, itemVariants, progressVariants } from "@/lib/animations";
import {
    Code2,
    Database,
    BarChart3,
    BookOpen,
    Brain,
    GraduationCap,
    Sparkles,
    TrendingUp
} from "lucide-react";

interface Skill {
    name: string;
    level: number;
    icon: React.ReactNode;
    color: string;
    description: string;
}

export function SkillsSection() {
    const { ref, isInView } = useInView({ threshold: 0.3 });

    const skills: Skill[] = [
        {
            name: "Python Development",
            level: 85,
            icon: <Code2 className="h-6 w-6" />,
            color: "from-blue-500 to-blue-600",
            description: "Backend development, automation, and scripting"
        },
        {
            name: "Data Science",
            level: 75,
            icon: <BarChart3 className="h-6 w-6" />,
            color: "from-purple-500 to-purple-600",
            description: "Analysis, visualization, and machine learning"
        },
        {
            name: "Database Management",
            level: 70,
            icon: <Database className="h-6 w-6" />,
            color: "from-green-500 to-green-600",
            description: "SQL, data modeling, and optimization"
        },
        {
            name: "Teaching & Mentoring",
            level: 90,
            icon: <GraduationCap className="h-6 w-6" />,
            color: "from-pink-500 to-pink-600",
            description: "Computer Science education and curriculum design"
        },
        {
            name: "Problem Solving",
            level: 88,
            icon: <Brain className="h-6 w-6" />,
            color: "from-indigo-500 to-indigo-600",
            description: "Analytical thinking and solution architecture"
        },
        {
            name: "Continuous Learning",
            level: 95,
            icon: <BookOpen className="h-6 w-6" />,
            color: "from-teal-500 to-teal-600",
            description: "Staying updated with latest technologies"
        }
    ];

    const techStack = [
        "Python", "Pandas", "Jupyter", "SQL",
        "Git", "VS Code"
    ];

    return (
        <section id="skills" className="py-20 px-4 bg-gray-50/50 dark:bg-gray-900/50" ref={ref}>
            <div className="max-w-6xl mx-auto">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="text-center mb-16"
                >
                    <motion.h2
                        className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                        variants={itemVariants}
                    >
                        Skills & Expertise
                    </motion.h2>
                    <motion.p
                        className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
                        variants={itemVariants}
                    >
                        A blend of technical proficiency and educational excellence
                    </motion.p>
                </motion.div>

                {/* Skills Grid */}
                <motion.div
                    className="grid md:grid-cols-2 gap-8 mb-16"
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            variants={itemVariants}
                            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className={`p-3 rounded-lg bg-gradient-to-r ${skill.color} text-white`}>
                                    {skill.icon}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-lg">
                                        {skill.name}
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        {skill.description}
                                    </p>
                                </div>
                            </div>

                            {/* Progress Bar */}
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600 dark:text-gray-400">Proficiency</span>
                                    {/* <span className="font-semibold text-gray-900 dark:text-gray-100">{skill.level}%</span> */}
                                </div>
                                {/* <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                    <motion.div
                                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full origin-left`}
                                        variants={progressVariants}
                                        custom={skill.level}
                                        initial="hidden"
                                        animate={isInView ? "visible" : "hidden"}
                                    />
                                </div> */}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Tech Stack */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="text-center"
                >
                    <motion.h3
                        className="text-2xl font-semibold mb-8 text-gray-900 dark:text-gray-100"
                        variants={itemVariants}
                    >
                        <Sparkles className="inline-block mr-2 h-6 w-6 text-yellow-500" />
                        Technologies I Work With
                    </motion.h3>

                    <motion.div
                        className="flex flex-wrap justify-center gap-4"
                        variants={containerVariants}
                    >
                        {techStack.map((tech, index) => (
                            <motion.span
                                key={tech}
                                variants={itemVariants}
                                className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 hover:from-blue-100 hover:to-purple-100 dark:hover:from-blue-900 dark:hover:to-purple-900 transition-all duration-300 cursor-default"
                                whileHover={{
                                    scale: 1.05,
                                    transition: { duration: 0.2 }
                                }}
                            >
                                {tech}
                            </motion.span>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Learning Journey */}
                <motion.div
                    variants={itemVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="mt-16 text-center bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 rounded-xl p-8 border border-blue-100 dark:border-blue-800"
                >
                    <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                        Always Growing
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Currently expanding my expertise in Machine Learning, AI applications in education,
                        and advanced Python frameworks. Every day is an opportunity to learn something new!
                    </p>
                </motion.div>
            </div>
        </section>
    );
} 