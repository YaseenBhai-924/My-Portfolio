"use client";

import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const primaryLinks = [
    { name: "About Me", href: "/#about" },
    { name: "Skills", href: "/#skills" },
    { name: "Projects", href: "/#projects" },
  ];

  const secondaryLinks = [
    { name: "Services", href: "/#services" },
    { name: "Experience", href: "/#experience" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <footer className="relative bg-neutral-950 text-white border-t border-neutral-900 overflow-hidden py-16">
      {/* Visual background glowing mesh circles */}
      <div className="absolute bottom-0 right-0 w-[30vw] h-[30vw] rounded-full bg-primary-500/5 blur-[120px] -z-10" />
      <div className="absolute top-0 left-0 w-[20vw] h-[20vw] rounded-full bg-violet-500/5 blur-[80px] -z-10" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-neutral-900">
          
          {/* Column 1: Logo & Brief Description */}
          <div className="md:col-span-4 flex flex-col items-start gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 font-geist-sans font-black text-2xl tracking-tight text-white group"
            >
              <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-r from-primary-500 to-orange-500 group-hover:scale-125 transition-transform duration-300" />
              YASEEN<span className="text-primary-500 font-black">.</span>
            </Link>
            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed font-semibold">
              {"Let's build something amazing together. I engineer high-performance web applications and sleek digital experiences."}
            </p>
            
            {/* Social icons */}
            <div className="flex items-center gap-3 mt-2">
              <a
                href="https://github.com/mryasinwebdeveloper"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900/60 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary-500/20 text-neutral-400"
                aria-label="GitHub"
              >
                <GithubIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/muhammadyaseen002"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900/60 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary-500/20 text-neutral-400"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href="mailto:yaseenofficial.webdev@gmail.com"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900/60 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary-500/20 text-neutral-400"
                aria-label="Email"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Directory */}
          <div className="md:col-span-2 flex flex-col items-start gap-4">
            <h4 className="text-[10px] uppercase font-mono font-bold tracking-widest text-primary-400">
              Navigation
            </h4>
            <div className="flex flex-col gap-3">
              {primaryLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-semibold text-neutral-400 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Services Directory */}
          <div className="md:col-span-2 flex flex-col items-start gap-4">
            <h4 className="text-[10px] uppercase font-mono font-bold tracking-widest text-primary-400">
              Explore
            </h4>
            <div className="flex flex-col gap-3">
              {secondaryLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-semibold text-neutral-400 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: Contact Details */}
          <div className="md:col-span-4 flex flex-col items-start gap-4 text-xs text-neutral-400">
            <h4 className="text-[10px] uppercase font-mono font-bold tracking-widest text-primary-400">
              Get in Touch
            </h4>
            <div className="space-y-3 font-semibold">
              <p className="flex items-center gap-2 text-neutral-300">
                <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-wider">Loc:</span>
                Islamabad, Pakistan
              </p>
              <p className="flex items-center gap-2">
                <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-wider">Mail:</span>
                <a
                  href="mailto:yaseenofficial.webdev@gmail.com"
                  className="text-neutral-300 hover:text-primary-400 hover:underline transition-colors font-mono break-all text-xs"
                >
                  yaseenofficial.webdev@gmail.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-wider">Call:</span>
                <a
                  href="tel:+923329065131"
                  className="text-neutral-300 hover:text-primary-400 hover:underline transition-colors font-mono text-xs"
                >
                  +92 332 9065131
                </a>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar Separator & Copy */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-xs font-semibold text-neutral-500">
            &copy; {currentYear} Muhammad Yaseen. All Rights Reserved.
          </p>
          <p className="text-[10px] text-neutral-600 font-mono">
            Next.js 15 • TypeScript • Tailwind CSS • Vercel
          </p>
        </div>

      </div>
    </footer>
  );
}
