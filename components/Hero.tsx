"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { motion } from "framer-motion";

export default function Hero() {
  const roles = React.useMemo(() => [
    "Scalable Web Applications",
    "High-Performance Backends",
    "Pixel-Perfect Frontends",
    "Modern Full-Stack Solutions",
  ], []);

  const [currentRoleIndex, setCurrentRoleIndex] = React.useState(0);
  const [currentText, setCurrentText] = React.useState("");
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [typingSpeed, setTypingSpeed] = React.useState(100);

  React.useEffect(() => {
    const handleTyping = () => {
      const fullText = roles[currentRoleIndex];
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullText) {
          setTypingSpeed(2000);
          setIsDeleting(true);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === "") {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, typingSpeed, roles]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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

  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("projects");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      window.history.pushState(null, "", "#projects");
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern -z-10" />

      {/* Modern Floating Blurred Circles (Elite Agency Style Loop) */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -50, 30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[15%] left-[10%] w-[35vw] h-[35vw] rounded-full bg-primary-500/10 blur-[130px] -z-10"
      />
      <motion.div
        animate={{
          x: [0, -30, 40, 0],
          y: [0, 50, -40, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-[15%] right-[10%] w-[30vw] h-[30vw] rounded-full bg-secondary-500/10 blur-[110px] -z-10"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6 text-center lg:text-left order-2 lg:order-1"
          >
            {/* Tagline Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary-500/20 bg-primary-500/10 text-primary-600 dark:bg-primary-500/15 dark:text-primary-400 text-xs font-bold tracking-wide uppercase shadow-sm"
            >
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Available for Work // Full-Stack Engineer
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-[1.1]"
            >
              {"Hi, I'm "}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500 dark:from-primary-400 dark:to-secondary-400">
                Muhammad Yaseen
              </span>
            </motion.h1>

            {/* Role Header with Typewriter Effect */}
            <motion.h2
              variants={itemVariants}
              className="text-xl sm:text-2xl font-extrabold text-neutral-800 dark:text-neutral-200 min-h-[36px] flex items-center justify-center lg:justify-start"
            >
              <span className="text-neutral-500 dark:text-neutral-400 mr-2">I build</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500 dark:from-primary-400 dark:to-secondary-400 inline-block relative font-extrabold">
                {currentText}
                <span className="inline-block w-[3px] h-[22px] bg-secondary-500 dark:bg-secondary-400 ml-1 animate-pulse" />
              </span>
            </motion.h2>

            {/* Paragraph Bio */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-neutral-600 dark:text-slate-300 max-w-2xl leading-relaxed mx-auto lg:mx-0 font-medium"
            >
              {"I am a Full-Stack Software Engineer specializing in Next.js, React, Node.js, and TypeScript. I bridge the gap between pixel-perfect frontend experiences and highly optimized, scalable backend systems to build production-ready applications that deliver real business value."}
            </motion.p>

            {/* Social Profile Links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center lg:justify-start gap-4"
            >
              <motion.a
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com/mryasinwebdeveloper"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/50 text-neutral-700 hover:text-black dark:border-white/10 dark:bg-neutral-900/50 dark:text-neutral-300 dark:hover:text-white transition-colors shadow-sm"
                aria-label="GitHub"
              >
                <GithubIcon className="h-5 w-5" />
              </motion.a>
              <motion.a
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.linkedin.com/in/muhammadyaseen002"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/50 text-neutral-700 hover:text-primary-600 dark:border-white/10 dark:bg-neutral-900/50 dark:text-neutral-300 dark:hover:text-primary-400 transition-colors shadow-sm"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="h-5 w-5" />
              </motion.a>
              <motion.div
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/contact"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/50 text-neutral-700 hover:text-primary-600 dark:border-white/10 dark:bg-neutral-900/50 dark:text-neutral-300 dark:hover:text-primary-400 transition-colors shadow-sm"
                  aria-label="Email"
                >
                  <Mail className="h-5 w-5" />
                </Link>
              </motion.div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#projects"
                onClick={handleScrollToProjects}
                className="group flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-primary-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-primary-700 transition-all glow-primary cursor-pointer"
              >
                View My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </motion.a>
              <motion.div
                className="w-full sm:w-auto"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white/50 px-6 py-3.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-50 dark:border-white/10 dark:bg-neutral-900/50 dark:text-neutral-300 dark:hover:bg-neutral-800 transition-all shadow-sm"
                >
                  {"Hire Me"}
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Interactive Geometric Centerpiece (Profile side) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              type: "spring",
              stiffness: 100,
              damping: 15,
            }}
            className="lg:col-span-5 flex items-center justify-center order-1 lg:order-2"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
              {/* Spinning Outer Ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-primary-500/40 animate-spin-slow" />

              {/* Floating Mesh Background */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-primary-500/20 to-secondary-500/20 animate-pulse-slow blur-xl" />

              {/* Central Glowing Backdrop (Dynamic slow pulse behind cutout) */}
              <motion.div
                animate={{
                  scale: [1, 1.04, 1],
                  opacity: [0.8, 1, 0.8],
                  rotate: 360
                }}
                transition={{
                  scale: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                  opacity: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 40, repeat: Infinity, ease: "linear" }
                }}
                className="absolute inset-10 rounded-full bg-gradient-to-tr from-primary-500/10 via-secondary-500/5 to-transparent border border-primary-500/10 dark:border-primary-400/5 shadow-[0_0_80px_rgba(16,185,129,0.08)] pointer-events-none flex items-center justify-center"
              >
                <div className="absolute inset-0 bg-grid-pattern opacity-10 rounded-full" />
              </motion.div>

              {/* Floating bokeh particle 1 */}
              <motion.div
                className="absolute w-4 h-4 rounded-full bg-primary-500/30 blur-[2px] z-0 pointer-events-none"
                animate={{
                  x: [-25, 25, -25],
                  y: [-35, 15, -35],
                  scale: [1, 1.25, 1],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ top: "22%", left: "12%" }}
              />
              {/* Floating bokeh particle 2 */}
              <motion.div
                className="absolute w-3.5 h-3.5 rounded-full bg-secondary-500/40 blur-[1px] z-0 pointer-events-none"
                animate={{
                  x: [25, -25, 25],
                  y: [15, -45, 15],
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ top: "58%", right: "8%" }}
              />
              {/* Floating bokeh particle 3 */}
              <motion.div
                className="absolute w-5 h-5 rounded-full bg-primary-400/20 blur-[3px] z-0 pointer-events-none"
                animate={{
                  x: [-15, 15, -15],
                  y: [35, -15, 35],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ bottom: "18%", left: "18%" }}
              />

              {/* Floating Profile Cutout (No bounding box clipping his body) */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                whileHover={{ scale: 1.07, y: -16 }}
                className="absolute inset-0 flex items-center justify-center z-10 cursor-pointer pointer-events-auto"
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src="/MY-Image.png"
                    alt="Muhammad Yaseen"
                    width={380}
                    height={380}
                    priority
                    className="object-contain max-h-[110%] select-none drop-shadow-[0_20px_40px_rgba(16,185,129,0.2)] dark:drop-shadow-[0_20px_50px_rgba(16,185,129,0.35)] filter brightness-100 dark:brightness-95 contrast-[101%] transition-all duration-300"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
