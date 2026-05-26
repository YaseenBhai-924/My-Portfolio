"use client";

import React from "react";
import Section from "./Section";
import { motion } from "framer-motion";

export default function About() {

  const cardVariants = {
    hover: { 
      y: -6, 
      scale: 1.018,
      boxShadow: "0 15px 35px -12px rgba(0,0,0,0.08)",
      transition: { type: "spring" as const, stiffness: 350, damping: 20 }
    },
  };

  return (
    <Section id="about" className="bg-neutral-50/50 dark:bg-neutral-900/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-500/20 mb-4 tracking-wider uppercase">
            🚀 Bio
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
            About Me
          </h2>
          <div className="mt-4 h-1 w-12 bg-primary-500 rounded-full mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Story Text */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold text-neutral-800 dark:text-neutral-200">
              Who is Muhammad Yaseen?
            </h3>
            
            <p className="text-neutral-600 dark:text-slate-300 leading-relaxed text-base">
              {"I'm Muhammad Yaseen, a passionate Full Stack Developer with 1–2 years of hands-on experience building dynamic and responsive web applications. I specialize in the MERN Stack — MongoDB, Express.js, React, and Node.js — along with modern tools like Next.js and Tailwind CSS."}
            </p>

            <p className="text-neutral-600 dark:text-slate-300 leading-relaxed text-base">
              {"I love turning complex problems into simple, clean, and user-friendly solutions. Whether it's crafting a smooth frontend experience or designing a robust backend API, I bring dedication and attention to detail to everything I build."}
            </p>

            <p className="text-neutral-600 dark:text-slate-300 leading-relaxed text-base">
              {"When I'm not coding, I'm always exploring new technologies and sharpening my skills to stay ahead in this fast-moving industry."}
            </p>
          </div>

          {/* Quick Info Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            {/* Quick Info Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover="hover"
              variants={cardVariants}
              className="p-6 rounded-2xl bg-white dark:bg-dark-card border border-neutral-200/60 dark:border-dark-border shadow-sm space-y-4 cursor-pointer"
            >
              <h4 className="font-bold text-lg text-neutral-800 dark:text-neutral-200 border-b border-neutral-100 dark:border-white/5 pb-2">
                Quick Info
              </h4>
              <div className="space-y-3.5">
                {[
                  { label: "Name", value: "Muhammad Yaseen" },
                  { label: "Role", value: "Full-Stack Software Engineer" },
                  { label: "Experience", value: "1–2 Years" },
                  { label: "Location", value: "Pakistan" },
                  { label: "Availability", value: "Open to Work", highlight: true },
                  { label: "Email", value: "yaseenofficial.webdev@gmail.com", isLink: true },
                  { label: "Phone", value: "03329065131", isLink: true },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex justify-between items-center py-1 border-b border-dashed border-neutral-100 dark:border-white/5 last:border-0"
                  >
                    <span className="text-sm font-semibold text-neutral-400 dark:text-neutral-500">
                      {item.label}
                    </span>
                    {item.highlight ? (
                      <span className="text-xs font-bold bg-primary-500/10 text-primary-600 dark:bg-primary-500/20 dark:text-primary-400 px-2.5 py-0.5 rounded-full">
                        {item.value}
                      </span>
                    ) : item.isLink ? (
                      <a
                        href={item.label === "Phone" ? `tel:${item.value}` : `mailto:${item.value}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-sm font-bold text-secondary-500 hover:underline hover:text-secondary-600 dark:text-secondary-400 dark:hover:text-secondary-300 break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-sm font-bold text-neutral-700 dark:text-neutral-300">
                        {item.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Educational Timeline Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ 
                y: -6, 
                scale: 1.025,
                boxShadow: "0 20px 40px -15px rgba(16,185,129,0.3)"
              }}
              className="p-6 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-600 dark:from-primary-600 dark:to-secondary-700 text-white shadow-xl glow-primary space-y-4 cursor-pointer"
            >
              <h4 className="font-bold text-lg">Academic Background</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-start border-l-2 border-white/30 pl-4 py-1">
                  <div>
                    <p className="text-sm font-bold">BS Software Engineering</p>
                    <p className="text-xs text-primary-100">International Islamic University, Islamabad</p>
                  </div>
                  <span className="text-[10px] uppercase font-bold bg-white/20 px-2 py-0.5 rounded">Graduated</span>
                </div>
                <div className="flex justify-between items-start border-l-2 border-white/30 pl-4 py-1">
                  <div>
                    <p className="text-sm font-bold">FSc Pre-Engineering</p>
                    <p className="text-xs text-primary-100">Concordia College Nowshera</p>
                  </div>
                  <span className="text-[10px] uppercase font-bold bg-white/20 px-2 py-0.5 rounded">Completed</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Section>
  );
}
