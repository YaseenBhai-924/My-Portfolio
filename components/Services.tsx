"use client";
 
import React from "react";
import Section from "./Section";
import { Code, Globe, Cpu, Layers, Wrench } from "lucide-react";
import { motion } from "framer-motion";

interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

const services: ServiceItem[] = [
  {
    icon: <Code className="h-6 w-6 text-primary-500" />,
    title: "Frontend Development",
    description: "I build clean, responsive, and interactive user interfaces using React.js, Next.js, and Tailwind CSS that work perfectly on all devices.",
    features: [
      "Responsive Layouts",
      "Next.js Performance Optimization",
      "Tailwind CSS Utility Styling",
      "Modern State & Interactions",
    ],
  },
  {
    icon: <Cpu className="h-6 w-6 text-secondary-500" />,
    title: "Backend Development",
    description: "I develop secure and scalable REST APIs and server-side logic using Node.js and Express.js connected to MongoDB databases.",
    features: [
      "RESTful API Development",
      "Secure JWT Token Auth",
      "MongoDB Database Modeling",
      "Robust Server-Side Logic",
    ],
  },
  {
    icon: <Globe className="h-6 w-6 text-primary-500" />,
    title: "Full Stack Web Apps",
    description: "From database design to UI — I deliver complete, production-ready web applications tailored to your business needs.",
    features: [
      "End-to-End MERN Development",
      "Complete Component Architecture",
      "Dynamic Database Integration",
      "Seamless API Communications",
    ],
  },
  {
    icon: <Layers className="h-6 w-6 text-secondary-500" />,
    title: "Website UI Design",
    description: "I design modern, visually appealing layouts with a focus on user experience, performance, and clean code.",
    features: [
      "Modern Grid Systems",
      "Responsive User Experience",
      "Pixel-Perfect Consistency",
      "Tailwind Theme Harmonization",
    ],
  },
  {
    icon: <Wrench className="h-6 w-6 text-primary-500" />,
    title: "Bug Fixing & Optimization",
    description: "I troubleshoot and fix issues in existing projects and optimize performance for faster load times and better user experience.",
    features: [
      "Logic Issue Debugging",
      "Page Speed Tuning",
      "Code Refactoring",
      "Responsive Layout Fixing",
    ],
  },
];

export default function Services() {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 90,
        damping: 15,
      },
    },
  };

  return (
    <Section id="services" className="relative overflow-hidden">
      {/* Dynamic drifting background circle */}
      <motion.div
        animate={{
          x: [0, -30, 20, 0],
          y: [0, 40, -30, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[20%] left-[5%] w-[25vw] h-[25vw] rounded-full bg-emerald-500/5 blur-[100px] -z-10"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest mb-3">
            What I Offer
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
            Professional Web & Engineering Services
          </p>
          <div className="mt-4 h-1 w-12 bg-primary-500 rounded-full mx-auto" />
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{
                y: -8,
                scale: 1.015,
                rotateX: 1,
                rotateY: 1,
                boxShadow: "0 20px 40px -15px rgba(0,0,0,0.08)",
              }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="group p-8 rounded-2xl bg-white dark:bg-dark-card border border-neutral-200/60 dark:border-white/5 shadow-sm hover:border-primary-500/20 dark:hover:border-primary-400/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-6">
                {/* Icon Container */}
                <motion.div 
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="inline-flex p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-white/5 text-primary-500 group-hover:bg-primary-500/10 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors"
                >
                  {service.icon}
                </motion.div>

                <div className="space-y-3">
                  <h3 className="font-extrabold text-xl text-neutral-800 dark:text-white group-hover:text-primary-500 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-slate-300 leading-relaxed font-medium">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Core Features bullets */}
              <div className="mt-6 pt-6 border-t border-neutral-100 dark:border-neutral-850">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-neutral-500 dark:text-slate-300">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-1.5 hover:text-neutral-800 dark:hover:text-white transition-colors">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary-500 group-hover:scale-125 transition-transform" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
