"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);

  const phoneNumber = "923329065131"; // international format, no +
  const message = encodeURIComponent(
    "Hi Muhammad Yaseen! I visited your portfolio and would like to discuss a project."
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl bg-neutral-900 dark:bg-neutral-800 text-white text-xs font-semibold px-3.5 py-2 shadow-xl border border-white/10 pointer-events-none"
          >
            Chat on WhatsApp
            {/* Arrow */}
            <span className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[6px] border-l-neutral-900 dark:border-l-neutral-800" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Outer pulse ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-ping pointer-events-none" />

      {/* Button */}
      <motion.div
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.93 }}
        transition={{ type: "spring", stiffness: 350, damping: 20 }}
        className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-[#25D366]/30 hover:shadow-[#25D366]/50 transition-shadow duration-300"
        style={{ width: "52px", height: "52px" }}
      >
        {/* WhatsApp SVG Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="h-7 w-7 fill-white"
          aria-hidden="true"
        >
          <path d="M16.003 3C9.375 3 4 8.373 4 15.003c0 2.18.586 4.22 1.606 5.98L4 29l8.217-1.582A12.942 12.942 0 0 0 16.003 28C22.63 28 28 22.63 28 16.003 28 9.374 22.63 3 16.003 3zm0 23.6a10.55 10.55 0 0 1-5.37-1.465l-.385-.228-4.878.94.975-4.762-.25-.397A10.546 10.546 0 0 1 5.4 15.003c0-5.858 4.745-10.603 10.603-10.603 5.858 0 10.597 4.745 10.597 10.603 0 5.856-4.739 10.597-10.597 10.597zm5.813-7.94c-.32-.16-1.89-.93-2.183-1.036-.292-.107-.505-.16-.717.16-.213.32-.822 1.036-.007 1.25.815.212 1.89.38 2.68 1.78.213.373.16.93-.053 1.25-.64.96-1.65 1.17-2.02 1.24a5.267 5.267 0 0 1-1.12-.054c-.267-.053-.693-.16-1.253-.373-.56-.213-2.13-.83-3.613-2.34-1.27-1.29-2.13-2.88-2.38-3.36-.253-.48-.027-.74.19-.98.195-.213.426-.533.64-.8.213-.266.266-.453.4-.72.133-.266.066-.5-.027-.7-.093-.2-.717-1.73-.98-2.37-.267-.64-.533-.533-.717-.533-.187 0-.4-.027-.613-.027a1.17 1.17 0 0 0-.853.4c-.293.32-1.12 1.09-1.12 2.66 0 1.57 1.147 3.087 1.307 3.3.16.213 2.26 3.447 5.48 4.834.767.333 1.36.533 1.827.68.767.24 1.467.206 2.02.127.613-.093 1.89-.773 2.156-1.52.267-.747.267-1.387.187-1.52-.08-.133-.293-.213-.613-.373z" />
        </svg>
      </motion.div>
    </a>
  );
}
