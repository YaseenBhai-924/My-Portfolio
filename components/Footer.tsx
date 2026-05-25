"use client";

import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: "About", href: "/#about" },
    { name: "Skills", href: "/#skills" },
    { name: "Projects", href: "/projects" },
    { name: "Services", href: "/#services" },
    { name: "Experience", href: "/#experience" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer className="bg-white dark:bg-dark-bg border-t border-neutral-100 dark:border-white/5 py-12 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute bottom-0 right-0 w-[20vw] h-[20vw] rounded-full bg-primary-500/5 blur-[80px] -z-10" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          
          {/* Logo & Brief Description */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 font-geist-sans font-bold text-xl tracking-tight text-neutral-900 dark:text-white"
            >
              <span className="h-3 w-3 rounded-full bg-primary-500" />
              MY<span className="text-primary-500">.</span>
            </Link>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-xs text-center md:text-left leading-relaxed">
              Engineering high-performance web applications and sleek developer portfolios. Focused on clean code and robust systems.
            </p>
          </div>

          {/* Quick Links Directory */}
          <div className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xs font-semibold text-neutral-500 hover:text-primary-500 dark:text-neutral-400 dark:hover:text-primary-400 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/5 bg-neutral-50 hover:bg-neutral-100 hover:text-black dark:border-white/5 dark:bg-neutral-900 dark:hover:bg-neutral-850 dark:text-neutral-400 dark:hover:text-white transition-all hover:scale-105"
              aria-label="GitHub"
            >
              <GithubIcon className="h-4.5 w-4.5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/5 bg-neutral-50 hover:bg-neutral-100 hover:text-primary-600 dark:border-white/5 dark:bg-neutral-900 dark:hover:bg-neutral-850 dark:text-neutral-400 dark:hover:text-primary-400 transition-all hover:scale-105"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="h-4.5 w-4.5" />
            </a>
            <a
              href="mailto:yaseen.swe99@gmail.com"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/5 bg-neutral-50 hover:bg-neutral-100 hover:text-primary-600 dark:border-white/5 dark:bg-neutral-900 dark:hover:bg-neutral-850 dark:text-neutral-400 dark:hover:text-primary-400 transition-all hover:scale-105"
              aria-label="Email"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
          </div>

        </div>

        {/* Separator & Copy */}
        <div className="mt-8 pt-8 border-t border-neutral-150 dark:border-neutral-850 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-[11px] font-semibold text-neutral-500 dark:text-neutral-400">
            &copy; {currentYear} Muhammad Yaseen. All Rights Reserved.
          </p>
          <p className="text-[10px] text-neutral-400 dark:text-white/40">
            Crafted with Next.js 15, TypeScript & Tailwind CSS. Deployed on Vercel.
          </p>
        </div>

      </div>
    </footer>
  );
}
