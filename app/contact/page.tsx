"use client";

import React, { useState } from "react";
import ContactForm from "@/components/Contact";
import { Plus, Minus, HelpCircle, Mail, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is your typical development stack?",
    answer: "I specialize in the MERN Stack (MongoDB, Express.js, React, Node.js) and modern Next.js 15 frameworks. I frequently work with TypeScript, Tailwind CSS, Supabase, Firebase, and orchestrate automated CI/CD deployments through Azure DevOps.",
  },
  {
    question: "How do you handle remote team collaborations?",
    answer: "I have extensive experience working in distributed development teams. I manage modular Git branch workflows, structure descriptive pull requests, participate in active code reviews, resolve merge bottlenecks, and leverage platforms like Jira, Slack, and Microsoft Teams.",
  },
  {
    question: "Are you available for contract roles or freelance?",
    answer: "Yes! I am highly motivated and actively accepting freelance consultancies, full-stack contracting agreements, and permanent full-time remote engineering positions.",
  },
  {
    question: "How do you ensure web performance and SEO optimization?",
    answer: "I apply core software engineering standards to web setups. I utilize Next.js Server Components, lightweight vector graphics, responsive image compression, structured JSON-LD schemas, and clean HTML semantic tags, achieving excellent Lighthouse speeds.",
  },
];

export default function ContactPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="relative min-h-screen pt-32 pb-24 overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid-pattern -z-10" />
      <div className="absolute top-[10%] left-[5%] w-[30vw] h-[30vw] rounded-full bg-primary-500/5 blur-[120px] -z-10" />
      <div className="absolute bottom-[15%] right-[5%] w-[25vw] h-[25vw] rounded-full bg-violet-500/5 blur-[100px] -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full space-y-16">
        {/* Page Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Let's Start a Conversation
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400">
            Have a scalable system requirement, need frontend polishing, or seeking an energetic Full Stack Software Engineer? Submit the form or check out standard FAQs.
          </p>
          <div className="h-1 w-12 bg-primary-500 rounded-full mx-auto" />
        </div>

        {/* Aggregate Reusable Contact section */}
        <div className="border-b border-neutral-100 dark:border-neutral-850 pb-16">
          <ContactForm />
        </div>

        {/* Extra FAQ Accordion Section */}
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <div className="inline-flex p-3 rounded-2xl bg-primary-50 dark:bg-primary-950/20 text-primary-600 dark:text-primary-400 border border-primary-500/10">
              <HelpCircle className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-neutral-850 dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-md mx-auto">
              Quick answers about my technical expertise, developer availability, and design processes.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl bg-white dark:bg-dark-card border border-neutral-200/60 dark:border-white/5 shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex items-center justify-between p-6 text-left font-bold text-base text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900/30 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <span className="p-1 rounded-full bg-neutral-100 dark:bg-neutral-850 text-neutral-500 shrink-0">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="p-6 pt-0 border-t border-neutral-100 dark:border-neutral-850/60 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
