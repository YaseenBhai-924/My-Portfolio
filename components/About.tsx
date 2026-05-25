"use client";

import React from "react";
import Section from "./Section";
import { GraduationCap, Award, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const stats = [
    {
      icon: <GraduationCap className="h-6 w-6 text-primary-500" />,
      title: "Academic Background",
      desc: "BS Software Engineering",
      subDesc: "IIU Islamabad",
    },
    {
      icon: <Briefcase className="h-6 w-6 text-emerald-500" />,
      title: "Focus Areas",
      desc: "Full Stack & DevOps",
      subDesc: "MERN Stack Specialist",
    },
    {
      icon: <Award className="h-6 w-6 text-secondary-500" />,
      title: "Core Philosophy",
      desc: "Scalable Solutions",
      subDesc: "Clean & Maintainable Code",
    },
  ];

  const cardVariants = {
    hover: { 
      y: -6, 
      scale: 1.018,
      boxShadow: "0 15px 35px -12px rgba(0,0,0,0.08)",
      transition: { type: "spring" as const, stiffness: 350, damping: 20 }
    },
  };

  const iconVariants = {
    hover: { 
      rotate: 15, 
      scale: 1.15,
      transition: { type: "spring" as const, stiffness: 300, damping: 15 }
    },
  };

  return (
    <Section id="about" className="bg-neutral-50/50 dark:bg-neutral-900/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest mb-3">
            About Me
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
            Driven by Passion, Guided by Software Engineering Principles
          </p>
          <div className="mt-4 h-1 w-12 bg-primary-500 rounded-full mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Story Text */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold text-neutral-800 dark:text-neutral-200">
              Who is Muhammad Yaseen?
            </h3>
            
            <p className="text-neutral-600 dark:text-slate-300 leading-relaxed">
              I am a dedicated **Mid-level Web Developer** and Software Engineer with a solid academic pedigree. I completed my higher secondary education (FSc Pre-Engineering) at Concordia College Nowshera, nurturing a deep analytical mindset, and later completed my Bachelor of Science in Software Engineering at the **International Islamic University Islamabad (IIUI)**. This rigorous engineering background structured my command of core paradigms, clean architecture, and highly normalized database designs.
            </p>

            <p className="text-neutral-600 dark:text-slate-300 leading-relaxed">
              Currently, I engineer robust web solutions as a **Mid-level Web Developer at ProWeb Technologies**, accumulating **1.5+ years of professional industry experience**. I specialize in bridging fluid frontend creativity with scalable backend microservices, mastering the MERN stack alongside modern Next.js 15, Supabase, and automated deployment architectures utilizing Azure DevOps and CI/CD pipelines.
            </p>

            <p className="text-neutral-600 dark:text-slate-300 leading-relaxed">
              I thrive in highly collaborative team environments where I actively manage modern Git workflows, participate in peer review pull requests, and resolve complex debugging bottlenecks. Continuous improvement is at the core of my professional development; I am constantly exploring cutting-edge web technologies to engineer highly available, scalable solutions that solve real business challenges.
            </p>

            {/* Career Goals Block */}
            <div className="p-5 rounded-2xl bg-white dark:bg-dark-card border border-neutral-200/60 dark:border-white/5 shadow-sm">
              <h4 className="text-sm font-bold text-neutral-800 dark:text-neutral-200 uppercase tracking-wider mb-2">
                My Career Vision & Goals
              </h4>
              <p className="text-sm text-neutral-600 dark:text-slate-300 leading-relaxed">
                My goal is to construct robust, high-performance, and secure digital products that deliver substantial value to end-users and businesses alike. I aspire to deepen my understanding of enterprise software design, microservices architecture, and cloud deployment pipelines, eventually leading technical teams to create high-impact products.
              </p>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover="hover"
                variants={cardVariants}
                className="flex items-start gap-4 p-6 rounded-2xl bg-white dark:bg-dark-card border border-neutral-200/60 dark:border-dark-border shadow-sm transition-all duration-350 cursor-pointer"
              >
                <motion.div 
                  variants={iconVariants}
                  className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-white/5 shrink-0"
                >
                  {stat.icon}
                </motion.div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                    {stat.title}
                  </h4>
                  <p className="text-lg font-bold text-neutral-800 dark:text-neutral-200">
                    {stat.desc}
                  </p>
                  <p className="text-sm text-neutral-500 dark:text-slate-300">
                    {stat.subDesc}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Educational Timeline Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ 
                y: -6, 
                scale: 1.025,
                boxShadow: "0 20px 40px -15px rgba(99,102,241,0.4)"
              }}
              className="p-6 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-600 dark:from-primary-600 dark:to-secondary-700 text-white shadow-xl glow-primary space-y-4 cursor-pointer"
            >
              <h4 className="font-bold text-lg">Academic Excellence</h4>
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
