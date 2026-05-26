"use client";

import React from "react";
import Link from "next/link";
import Section from "./Section";
import Image from "next/image";
import { ExternalLink, ArrowRight } from "lucide-react";
import { GithubIcon } from "./Icons";
import { motion } from "framer-motion";

export interface Project {
  id: string;
  title: string;
  category: "Full Stack" | "Frontend" | "SaaS";
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl?: string;
  imageType: "dashboard" | "ecommerce" | "saas" | "portfolio";
}

export const featuredProjects: Project[] = [
  {
    id: "careerrise",
    title: "CareerRise",
    category: "Full Stack",
    description: "CareerRise is a modern career development platform designed to help professionals and job seekers grow their careers. It provides smart tools for job discovery, resume building, and career guidance — all in one place.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com/mryasinwebdeveloper",
    liveUrl: "https://www.careerrise.com.au/",
    imageUrl: "/Career Rise.PNG",
    imageType: "dashboard",
  },
  {
    id: "prokitchen",
    title: "ProKitchen",
    category: "Full Stack",
    description: "ProKitchen is a smart kitchen management web app tailored for restaurants and catering businesses. It streamlines kitchen operations, order management, and menu planning in a simple dashboard interface.",
    tech: ["React.js", "Express.js", "MongoDB", "Node.js", "CSS3"],
    githubUrl: "https://github.com/mryasinwebdeveloper",
    liveUrl: "https://prokitchenconnect.com.au/",
    imageUrl: "/Prokitchen.PNG",
    imageType: "saas",
  },
  {
    id: "smart-guard",
    title: "Smart Guard",
    category: "Full Stack",
    description: "Smart Guard is a security management web application built for modern businesses. It provides intelligent monitoring, guard scheduling, and incident reporting tools to keep operations safe and organized.",
    tech: ["MERN Stack", "Tailwind CSS", "REST APIs"],
    githubUrl: "https://github.com/mryasinwebdeveloper",
    liveUrl: "https://www.smartguardgroup.com.au/",
    imageUrl: "/Smart Guard.PNG",
    imageType: "portfolio",
  },
];

// Helper component to render beautiful modern vector/CSS visual designs instead of blank image files
export function ProjectImage({ type }: { type: Project["imageType"] }) {
  switch (type) {
    case "dashboard":
      return (
        <div className="relative h-full w-full bg-slate-900 overflow-hidden flex flex-col p-4 font-mono text-[9px] text-neutral-400 select-none">
          {/* Mock Dashboard header */}
          <div className="flex justify-between items-center border-b border-neutral-800 pb-2 mb-2">
            <span className="text-primary-400 font-bold font-sans">COLLAB_SPACE // DB</span>
            <span className="bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded text-[8px]">ACTIVE</span>
          </div>
          {/* Charts preview */}
          <div className="grid grid-cols-3 gap-2 mb-2">
            <div className="bg-slate-800/80 rounded p-1 border border-neutral-700/50">
              <p className="text-[7px]">TASKS</p>
              <p className="text-xs font-bold text-white">48</p>
            </div>
            <div className="bg-slate-800/80 rounded p-1 border border-neutral-700/50">
              <p className="text-[7px]">COLLAB</p>
              <p className="text-xs font-bold text-violet-400">12</p>
            </div>
            <div className="bg-slate-800/80 rounded p-1 border border-neutral-700/50">
              <p className="text-[7px]">PING</p>
              <p className="text-xs font-bold text-emerald-400">14ms</p>
            </div>
          </div>
          {/* Visual chart wave bar */}
          <div className="flex-1 bg-slate-800/40 rounded border border-neutral-800 p-2 flex flex-col justify-between">
            <div className="flex justify-between text-[7px] text-neutral-500 border-b border-neutral-800/60 pb-1">
              <span>REAL-TIME METRIC WORKFLOW</span>
              <span>AZURE PIPELINE</span>
            </div>
            <div className="flex items-end gap-1.5 h-12 pt-2">
              <div className="flex-1 bg-primary-500/80 h-[30%] rounded-sm" />
              <div className="flex-1 bg-primary-500/80 h-[45%] rounded-sm animate-pulse" />
              <div className="flex-1 bg-primary-500/80 h-[25%] rounded-sm" />
              <div className="flex-1 bg-primary-500/80 h-[60%] rounded-sm" />
              <div className="flex-1 bg-violet-500/80 h-[80%] rounded-sm animate-pulse" />
              <div className="flex-1 bg-violet-500/80 h-[70%] rounded-sm" />
              <div className="flex-1 bg-emerald-500/80 h-[95%] rounded-sm" />
            </div>
          </div>
        </div>
      );
    case "ecommerce":
      return (
        <div className="relative h-full w-full bg-neutral-950 overflow-hidden flex flex-col p-4 select-none">
          {/* E-Commerce mock layout */}
          <div className="flex justify-between items-center mb-2 border-b border-neutral-900 pb-2">
            <span className="text-xs font-bold text-white tracking-widest uppercase">NOVA_COMM</span>
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
              <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 flex-1">
            <div className="bg-neutral-900 border border-neutral-800 rounded p-2 flex flex-col justify-between">
              <div className="h-8 bg-neutral-800 rounded flex items-center justify-center text-[10px] text-white">📦 Image</div>
              <div className="space-y-1 mt-1">
                <div className="h-1 bg-neutral-700 rounded w-4/5" />
                <div className="h-1.5 bg-primary-500 rounded w-1/3" />
              </div>
            </div>
            <div className="bg-neutral-900 border border-neutral-800 rounded p-2 flex flex-col justify-between">
              <div className="h-8 bg-neutral-800 rounded flex items-center justify-center text-[10px] text-white">🛍️ Image</div>
              <div className="space-y-1 mt-1">
                <div className="h-1 bg-neutral-700 rounded w-4/5" />
                <div className="h-1.5 bg-primary-500 rounded w-1/3" />
              </div>
            </div>
          </div>
        </div>
      );
    case "saas":
      return (
        <div className="relative h-full w-full bg-zinc-900 overflow-hidden flex flex-col justify-between p-4 font-mono text-[8px] text-neutral-400 select-none">
          <div className="flex items-center gap-1.5 text-secondary-500 font-bold border-b border-neutral-800 pb-1.5">
            <span className="flex h-1.5 w-1.5 rounded-full bg-secondary-500" />
            <span>BIZ_CORE_INTEGRATOR // AWS</span>
          </div>
          <div className="flex-1 py-2 flex flex-col gap-1">
            <div className="bg-neutral-950 border border-neutral-800 rounded p-1 flex items-center justify-between">
              <span className="text-[7px]">TRIGGER_EMAIL_JS</span>
              <span className="text-emerald-400">SUCCESS</span>
            </div>
            <div className="bg-neutral-950 border border-neutral-800 rounded p-1 flex items-center justify-between">
              <span className="text-[7px]">AZURE_DOCKER_BUILD</span>
              <span className="text-emerald-400">PASSED</span>
            </div>
            <div className="bg-neutral-950 border border-neutral-800 rounded p-1 flex items-center justify-between">
              <span className="text-[7px]">MONGO_DB_INDEX</span>
              <span className="text-secondary-400">SYNCED</span>
            </div>
          </div>
          <div className="h-1.5 bg-neutral-850 rounded overflow-hidden">
            <div className="h-full w-4/5 bg-secondary-500 rounded" />
          </div>
        </div>
      );
    case "portfolio":
      return (
        <div className="relative h-full w-full bg-neutral-900 overflow-hidden flex items-center justify-center select-none">
          <div className="text-center p-4">
            <div className="text-xl font-black text-white tracking-widest uppercase">
              PORTFOLIO<span className="text-primary-500">.</span>V2
            </div>
            <p className="text-[8px] text-neutral-400 mt-1 uppercase tracking-widest">NEXT.JS 15 + TAILWIND</p>
          </div>
        </div>
      );
    default:
      return <div className="h-full w-full bg-neutral-900" />;
  }
}

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <Section id="projects" className="bg-neutral-50/50 dark:bg-neutral-900/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest mb-3">
              My Works
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
              Featured Solutions & Engineering Projects
            </p>
            <div className="mt-4 h-1 w-12 bg-primary-500 rounded-full" />
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 dark:border-white/10 px-5 py-2.5 text-sm font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all self-start md:self-auto shadow-sm"
            >
              Explore All Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        {/* Project Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featuredProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{
                y: -10,
                scale: 1.015,
                boxShadow: "0 20px 45px -15px rgba(0,0,0,0.08)",
              }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="group flex flex-col h-full rounded-2xl bg-white dark:bg-dark-card border border-neutral-200/60 dark:border-white/5 shadow-md hover:border-primary-500/20 dark:hover:border-primary-400/20 overflow-hidden transition-all duration-300"
            >
              {/* Browser Mockup Preview */}
              <div className="relative overflow-hidden border-b border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900">
                {/* Browser Chrome Bar */}
                <div className="flex items-center gap-1.5 px-3 py-2 bg-neutral-200 dark:bg-neutral-800 border-b border-neutral-300 dark:border-neutral-700">
                  {/* Traffic light dots */}
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                  {/* Fake URL bar */}
                  <div className="ml-2 flex-1 bg-white dark:bg-neutral-700 rounded-md px-2.5 py-0.5 text-[9px] text-neutral-400 dark:text-neutral-400 font-mono truncate border border-neutral-300 dark:border-neutral-600">
                    {project.liveUrl.replace("https://", "")}
                  </div>
                  {/* Category badge */}
                  <span className="bg-neutral-900/90 dark:bg-neutral-950 text-white text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full border border-white/10 shrink-0">
                    {project.category}
                  </span>
                </div>

                {/* Screenshot */}
                <div className="relative h-52 overflow-hidden">
                  {project.imageUrl ? (
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  ) : (
                    <ProjectImage type={project.imageType} />
                  )}
                  {/* Bottom fade for smooth transition into card body */}
                  <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white dark:from-dark-card to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Text Information */}
              <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-extrabold text-lg text-neutral-800 dark:text-white group-hover:text-primary-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-neutral-600 dark:text-slate-300 leading-relaxed line-clamp-3 font-medium">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-bold text-neutral-500 dark:text-slate-300 bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4 pt-2 border-t border-neutral-100 dark:border-neutral-850">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold text-neutral-700 hover:text-black dark:text-slate-300 dark:hover:text-white transition-colors"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      Code
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
