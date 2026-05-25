"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

interface NavItem {
  name: string;
  href: string;
  isSection: boolean;
  sectionId?: string;
}

const navItems: NavItem[] = [
  { name: "Home", href: "/", isSection: false },
  { name: "About", href: "/#about", isSection: true, sectionId: "about" },
  { name: "Skills", href: "/#skills", isSection: true, sectionId: "skills" },
  { name: "Projects", href: "/#projects", isSection: true, sectionId: "projects" },
  { name: "Services", href: "/#services", isSection: true, sectionId: "services" },
  { name: "Experience", href: "/#experience", isSection: true, sectionId: "experience" },
  { name: "Contact", href: "/contact", isSection: false },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Handle transparent to glassmorphic header morph
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Check current scroll position to update active hash-link
      if (pathname === "/") {
        const sections = navItems
          .filter((item) => item.isSection && item.sectionId)
          .map((item) => document.getElementById(item.sectionId!));

        let currentSectionId = "";
        for (const section of sections) {
          if (section) {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 120 && rect.bottom >= 120) {
              currentSectionId = section.id;
              break;
            }
          }
        }
        setActiveSection(currentSectionId);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    setIsOpen(false);
    if (item.isSection && pathname === "/" && item.sectionId) {
      e.preventDefault();
      const element = document.getElementById(item.sectionId);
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
        
        // Update URL hash without hard navigation
        window.history.pushState(null, "", `#${item.sectionId}`);
        setActiveSection(item.sectionId);
      }
    }
  };

  const isActive = (item: NavItem) => {
    if (item.isSection) {
      return pathname === "/" && activeSection === item.sectionId;
    }
    return pathname === item.href;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "glass-nav shadow-lg py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-12 items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 font-geist-sans font-bold text-xl tracking-tight text-neutral-900 dark:text-white"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary-500"></span>
              </span>
              MY<span className="text-primary-500">.</span>
            </Link>

            {/* Desktop Navigation */}
            <nav 
              className="hidden md:flex items-center gap-1 relative"
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  onMouseEnter={() => setHoveredIndex(index)}
                  className={`relative px-4 py-2 text-sm font-semibold transition-colors rounded-full duration-200 ${
                    isActive(item)
                      ? "text-primary-600 dark:text-primary-400"
                      : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white"
                  }`}
                >
                  {item.name}
                  {/* Sliding Hover Background Pill */}
                  {hoveredIndex === index && (
                    <motion.span
                      layoutId="hoverNavPill"
                      className="absolute inset-0 bg-neutral-100/90 dark:bg-dark-card/60 -z-10 rounded-full border border-neutral-200/20 dark:border-white/5 shadow-sm"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    />
                  )}
                  {/* Glowing active indicator dot */}
                  {isActive(item) && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-1.5 left-1/2 -translate-x-1/2 h-1 w-1 bg-primary-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* Right Buttons */}
            <div className="hidden md:flex items-center gap-4">
              <ThemeToggle />
              <Link
                href="/contact"
                className="flex items-center gap-1.5 rounded-full bg-primary-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-primary-700 hover:scale-105 active:scale-95 transition-all glow-primary"
              >
                Hire Me
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-3">
              <ThemeToggle />
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/50 text-neutral-800 transition-all dark:border-white/10 dark:bg-neutral-900/50 dark:text-neutral-300"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-4/5 max-w-sm bg-white dark:bg-dark-bg p-6 shadow-2xl flex flex-col justify-between border-l border-neutral-100 dark:border-white/5 md:hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-bold text-xl tracking-tight text-neutral-900 dark:text-white">
                    MY<span className="text-primary-500">.</span>Menu
                  </span>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-neutral-800 dark:border-white/10 dark:text-neutral-300"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="flex flex-col gap-3">
                  {navItems.map((item, idx) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: 25 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ 
                        type: "spring",
                        stiffness: 120,
                        damping: 18,
                        delay: idx * 0.04 
                      }}
                      whileHover={{ x: 6 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Link
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item)}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-bold transition-all-custom ${
                          isActive(item)
                            ? "bg-primary-500/10 text-primary-500 border border-primary-500/25"
                            : "text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-dark-card border border-transparent dark:hover:border-dark-border"
                        }`}
                      >
                        {item.name}
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </div>

              <div className="mt-8 flex flex-col gap-4">
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-600 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-700 glow-primary"
                >
                  Hire Me
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
