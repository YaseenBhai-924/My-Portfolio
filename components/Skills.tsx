"use client";

import React, { useState } from "react";
import Section from "./Section";
import { motion, AnimatePresence } from "framer-motion";

interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools";
  level: number; // percentage
  icon: string; // text representational badge
}

const skills: Skill[] = [
  // Frontend
  { name: "React.js", category: "frontend", level: 95, icon: "React" },
  { name: "Next.js", category: "frontend", level: 90, icon: "Next" },
  { name: "TypeScript", category: "frontend", level: 85, icon: "TS" },
  { name: "JavaScript", category: "frontend", level: 92, icon: "JS" },
  { name: "Tailwind CSS", category: "frontend", level: 95, icon: "TW" },
  { name: "HTML5 & CSS3", category: "frontend", level: 95, icon: "HTML" },
  
  // Backend & Databases
  { name: "Node.js", category: "backend", level: 88, icon: "Node" },
  { name: "Express.js", category: "backend", level: 90, icon: "Exp" },
  { name: "MongoDB", category: "backend", level: 85, icon: "MDB" },
  { name: "Supabase", category: "backend", level: 82, icon: "Supa" },
  { name: "Firebase", category: "backend", level: 85, icon: "Fire" },
  
  // Tools & DevOps
  { name: "Git & GitHub", category: "tools", level: 90, icon: "Git" },
  { name: "Azure DevOps", category: "tools", level: 78, icon: "Azure" },
  { name: "EmailJS", category: "tools", level: 92, icon: "EJS" },
  { name: "RESTful APIs", category: "tools", level: 90, icon: "API" },
  { name: "Package Managers (npm)", category: "tools", level: 92, icon: "npm" },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<"all" | "frontend" | "backend" | "tools">("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  const categories = [
    { id: "all", label: "All Skills" },
    { id: "frontend", label: "Frontend Web" },
    { id: "backend", label: "Backend & MERN" },
    { id: "tools", label: "DevOps & Tools" },
  ] as const;

  return (
    <Section id="skills" className="relative">
      <div className="absolute top-[40%] right-[5%] w-[25vw] h-[25vw] rounded-full bg-primary-500/5 blur-[100px] animate-blob -z-10" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest mb-3">
            My Expertise
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
            Professional Skill Set & Stack
          </p>
          <div className="mt-4 h-1 w-12 bg-primary-500 rounded-full mx-auto" />
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all-custom ${
                activeCategory === category.id
                  ? "bg-primary-600 text-white shadow-md glow-primary"
                  : "bg-neutral-100 hover:bg-neutral-200 text-neutral-600 dark:bg-neutral-900 dark:hover:bg-neutral-800 dark:text-neutral-300"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={skill.name}
                className="group flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-dark-card border border-neutral-200/60 dark:border-white/5 shadow-sm hover:shadow-md hover:border-primary-500/30 dark:hover:border-primary-400/20 transition-all duration-300 relative overflow-hidden"
              >
                {/* Glow highlight */}
                <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-br from-primary-500/5 to-transparent rounded-tr-2xl group-hover:scale-150 transition-transform duration-500 -z-10" />

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center font-mono font-bold text-xs bg-primary-50 dark:bg-primary-950/30 text-primary-600 dark:text-primary-400 h-9 w-9 rounded-xl border border-primary-500/10">
                      {skill.icon}
                    </span>
                    <h3 className="font-bold text-neutral-800 dark:text-neutral-100 text-base">
                      {skill.name}
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-neutral-400 group-hover:text-primary-500 transition-colors">
                    {skill.level}%
                  </span>
                </div>

                <div className="space-y-1">
                  {/* Skill level track */}
                  <div className="h-2 w-full rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-primary-500 to-violet-500 dark:from-primary-400 dark:to-violet-400"
                    />
                  </div>
                  <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">
                    {skill.category === "frontend"
                      ? "Frontend Engineering"
                      : skill.category === "backend"
                      ? "Backend & Database"
                      : "DevOps & Integrations"}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </Section>
  );
}
