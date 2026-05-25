"use client";

import React from "react";
import Section from "./Section";
import { Briefcase, GraduationCap, Calendar, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

interface ExperienceItem {
  icon: React.ReactNode;
  role: string;
  organization: string;
  period: string;
  type: "work" | "education";
  description: string[];
}

const experienceData: ExperienceItem[] = [
  {
    icon: <Briefcase className="h-5 w-5 text-primary-500" />,
    role: "Mid-level Web Developer",
    organization: "ProWeb Technologies",
    period: "2024 – Present (1.5+ Years)",
    type: "work",
    description: [
      "Architect and maintain high-performance full-stack web applications using the MERN stack, Next.js, and TypeScript, delivering robust user interfaces and responsive API workflows.",
      "Lead frontend optimization strategies, implementing modular code designs, static generation rendering (ISR/SSG), and HSL-tailored premium UI components.",
      "Integrate serverless capabilities and real-time event listeners utilizing Supabase and Firebase for instant data synchronization across clients.",
      "Oversee developer git workflows, coordinating structured branch policies, performing peer-reviews on pull requests, and resolving complex merge conflicts.",
      "Manage end-to-end DevOps cycles, designing automated deployment pipelines in Azure DevOps and hosting systems on custom cloud structures."
    ],
  },
  {
    icon: <Briefcase className="h-5 w-5 text-secondary-500" />,
    role: "Full-Stack Developer",
    organization: "Real-World Projects & Collaboration",
    period: "2023 – 2024",
    type: "work",
    description: [
      "Engineered high-performance web applications ranging from SaaS platforms to complex e-commerce structures, utilizing React.js, Next.js, and Node.js.",
      "Thrived in agile developer teams managing Git version control: successfully created structured branch flows, coordinated pull requests, and resolved merge conflicts.",
      "Engineered robust client-side and server-side integrations, utilizing MongoDB for data storage alongside Supabase and Firebase for real-time APIs.",
      "Orchestrated robust DevOps flows, automating builds and deploying services via Azure DevOps pipelines and Vercel hosting.",
      "Debugged production-level logic errors, refactored slow DB queries, and optimized code rendering to ensure seamless responsive UI transitions.",
    ],
  },
  {
    icon: <GraduationCap className="h-5 w-5 text-emerald-500" />,
    role: "Bachelor of Science in Software Engineering",
    organization: "International Islamic University, Islamabad",
    period: "2021 – 2025",
    type: "education",
    description: [
      "Obtained standard theoretical and practical training in Software Architecture, Algorithms, Databases, Web Engineering, and Project Management.",
      "Led university project groups as head programmer, applying Agile Scrum methods to deliver working software artifacts within deadlines.",
      "Solidified command over data modeling, clean code architecture, and structured analytical problem-solving.",
    ],
  },
  {
    icon: <GraduationCap className="h-5 w-5 text-slate-400" />,
    role: "FSc Pre-Engineering",
    organization: "Concordia College Nowshera",
    period: "2019 – 2021",
    type: "education",
    description: [
      "Completed higher secondary education focusing on advanced Mathematics, Physics, and analytical logic.",
      "Laid the essential mathematical and quantitative groundwork crucial for computing, algorithmic thinking, and computer science concepts.",
    ],
  },
];

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <Section id="experience" className="bg-neutral-50/50 dark:bg-neutral-900/10 relative overflow-hidden">
      {/* Animated Floating Background Mesh */}
      <motion.div
        animate={{
          x: [0, 20, -10, 0],
          y: [0, -30, 20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[20%] left-[10%] w-[30vw] h-[30vw] rounded-full bg-primary-500/5 blur-[120px] -z-10"
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest mb-3">
            My Path
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
            Experience & Learning Journey
          </p>
          <div className="mt-4 h-1 w-12 bg-primary-500 rounded-full mx-auto" />
        </div>

        {/* Timeline Axis Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative border-l-2 border-neutral-200 dark:border-neutral-800 ml-4 md:ml-6 space-y-12"
        >
          {experienceData.map((exp, index) => (
            <motion.div
              key={`${exp.role}-${index}`}
              variants={itemVariants}
              className="relative pl-8 md:pl-10 group"
            >
              {/* Timeline Connector Ring */}
              <div className="absolute -left-[17px] top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-dark-bg border-2 border-neutral-200 dark:border-neutral-850 text-neutral-600 dark:text-neutral-350 group-hover:border-primary-500 group-hover:text-primary-500 group-hover:scale-115 transition-all duration-350 shadow-sm z-10">
                {exp.icon}
              </div>

              {/* Interactive Timeline Card */}
              <motion.div
                whileHover={{
                  y: -6,
                  scale: 1.01,
                  boxShadow: "0 10px 30px -10px rgba(0,0,0,0.08)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="p-6 md:p-8 rounded-2xl bg-white dark:bg-dark-card border border-neutral-200/60 dark:border-white/5 shadow-sm transition-all duration-300 space-y-4"
              >
                
                {/* Meta details */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-100 dark:border-neutral-850 pb-3">
                  <div>
                    <h3 className="font-extrabold text-lg md:text-xl text-neutral-800 dark:text-white group-hover:text-primary-500 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-neutral-500 dark:text-slate-300">
                      {exp.organization}
                    </p>
                  </div>
                  
                  <div className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full bg-neutral-100 dark:bg-neutral-850 px-3 py-1 text-xs font-bold text-neutral-600 dark:text-neutral-300">
                    <Calendar className="h-3 w-3 text-primary-500" />
                    {exp.period}
                  </div>
                </div>

                {/* Description Bullets */}
                <ul className="space-y-2.5">
                  {exp.description.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-neutral-600 dark:text-slate-300 leading-relaxed">
                      <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
