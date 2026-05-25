"use client";

import React, { useState, useMemo } from "react";
import { Project, ProjectImage } from "@/components/Projects";
import { ExternalLink, Search, Code2 } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { motion, AnimatePresence } from "framer-motion";

const allProjectsList: Project[] = [
  {
    id: "collabspace",
    title: "CollabSpace - Multi-tenant Task Manager",
    category: "Full Stack",
    description: "A collaborative real-time team management dashboard. Employs MongoDB, Express.js, and Node.js for backend processing, paired with Supabase subscription channels for instant state synchronization.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Supabase", "Tailwind CSS"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    imageType: "dashboard",
  },
  {
    id: "novacommerce",
    title: "NovaCommerce - Dynamic E-Commerce",
    category: "Frontend",
    description: "A high-performance storefront featuring client-side faceted searching, modern cart animations, and rapid static generation. Optimized fully for high-performance lighthouse metrics.",
    tech: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "Firebase"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    imageType: "ecommerce",
  },
  {
    id: "bizcore",
    title: "BizCore SaaS Analytics Portal",
    category: "SaaS",
    description: "An enterprise-grade metrics dashboard and automation platform. Engineered with robust Git flow standards, automated Azure DevOps deployments, and seamless EmailJS reporting integrations.",
    tech: ["Next.js", "Node.js", "Azure DevOps", "EmailJS", "MongoDB"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    imageType: "saas",
  },
  {
    id: "eliteproperty",
    title: "EliteProperty - Real Estate Portal",
    category: "Full Stack",
    description: "A premium real estate listing system featuring advanced filtering, dynamic Google Maps spatial searches, and backend database integrations with Supabase.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Google Maps API"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    imageType: "dashboard",
  },
  {
    id: "aeroweather",
    title: "AeroWeather Radar Panel",
    category: "Frontend",
    description: "A gorgeous weather dashboard retrieving geographic atmospheric radar metrics. Displays interactive graphs utilizing Chart.js and clean responsive animations.",
    tech: ["React.js", "Tailwind CSS", "Framer Motion", "REST Weather API", "Chart.js"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    imageType: "saas",
  },
  {
    id: "sysadmin",
    title: "SysAdmin SSH Terminal Monitor",
    category: "SaaS",
    description: "A server telemetry reporting panel showing real-time CPU, RAM, and active processes via WebSockets and secure client polling services.",
    tech: ["Node.js", "Express.js", "WebSocket", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    imageType: "dashboard",
  },
];

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "Full Stack" | "Frontend" | "SaaS">("all");

  const categories = [
    { id: "all", label: "All Works" },
    { id: "Full Stack", label: "Full Stack / MERN" },
    { id: "Frontend", label: "Frontend Web" },
    { id: "SaaS", label: "DevOps & SaaS" },
  ] as const;

  // Filter projects by search query and category
  const filteredProjects = useMemo(() => {
    return allProjectsList.filter((project) => {
      const matchesCategory = selectedCategory === "all" || project.category === selectedCategory;
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tech.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="relative min-h-screen pt-32 pb-24 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-grid-pattern -z-10" />
      <div className="absolute top-[10%] left-[5%] w-[30vw] h-[30vw] rounded-full bg-primary-500/5 blur-[120px] -z-10" />
      <div className="absolute bottom-[10%] right-[5%] w-[25vw] h-[25vw] rounded-full bg-secondary-500/5 blur-[100px] -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Engineering Portfolio
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400">
            A comprehensive catalog of scalable web applications, REST API integrations, and robust user interface solutions engineered with clean-code standards.
          </p>
          <div className="h-1 w-12 bg-primary-500 rounded-full mx-auto" />
        </div>

        {/* Filter Toolbar (Search + Category Select) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 p-6 rounded-2xl bg-white/80 dark:bg-dark-card/80 border border-neutral-200/60 dark:border-white/5 backdrop-blur-md shadow-sm">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 order-2 md:order-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all-custom cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-primary-600 text-white shadow-md glow-primary"
                    : "bg-neutral-100 hover:bg-neutral-200 text-neutral-600 dark:bg-neutral-900 dark:hover:bg-neutral-800 dark:text-neutral-350"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative max-w-sm w-full order-1 md:order-2">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-400 pointer-events-none">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              placeholder="Search by tech, title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-neutral-200 dark:border-white/5 bg-neutral-50/50 dark:bg-neutral-900/50 pl-10 pr-4 py-2.5 text-xs font-semibold text-neutral-800 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 dark:focus:border-primary-400 dark:focus:ring-primary-400 transition-all"
            />
          </div>
        </div>

        {/* Search Results Summary */}
        <div className="mb-6 text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-2 pl-2">
          <Code2 className="h-4 w-4 text-primary-500" />
          Showing {filteredProjects.length} Projects
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group flex flex-col h-full rounded-2xl bg-white dark:bg-dark-card border border-neutral-200/60 dark:border-white/5 shadow-md hover:shadow-xl hover:border-primary-500/20 dark:hover:border-primary-400/20 overflow-hidden transition-all duration-300"
              >
                {/* Animated Graphic Preview Container */}
                <div className="h-48 relative overflow-hidden border-b border-neutral-150 dark:border-neutral-800">
                  <ProjectImage type={project.imageType} />
                  
                  {/* Tech category badge overlay */}
                  <span className="absolute top-3 left-3 bg-neutral-900/90 text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full border border-white/10 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Text Information */}
                <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-extrabold text-lg text-neutral-800 dark:text-white group-hover:text-primary-500 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Tech stack tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((tag) => (
                        <span
                          key={tag}
                          className="text-[9px] font-bold text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-850 px-2 py-0.5 rounded-md"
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
                        className="flex items-center gap-1.5 text-xs font-semibold text-neutral-700 hover:text-black dark:text-neutral-400 dark:hover:text-white transition-colors"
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
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-white/50 dark:bg-dark-card/50 rounded-2xl border border-dashed border-neutral-200 dark:border-white/5"
          >
            <p className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">
              No projects matched your specific query. Try typing another tech stack!
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
