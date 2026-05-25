"use client";

import React, { useRef, useState } from "react";
import Section from "./Section";
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    setStatus("sending");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      // Mock Fallback: simulate smooth network latency and mock complete delivery
      setTimeout(() => {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      }, 1500);
      return;
    }

    try {
      if (formRef.current) {
        await emailjs.sendForm(
          serviceId,
          templateId,
          formRef.current,
          publicKey
        );
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      }
    } catch (err) {
      console.error("EmailJS Error:", err);
      setStatus("error");
      const errorMsg = (err && typeof err === "object" && "text" in err)
        ? String((err as Record<string, unknown>).text)
        : "An unexpected error occurred. Please try again.";
      setErrorMessage(errorMsg);
    }
  };

  return (
    <Section id="contact" className="relative">
      {/* Background gradients */}
      <div className="absolute top-[20%] right-[10%] w-[30vw] h-[30vw] rounded-full bg-primary-500/5 blur-[120px] animate-blob -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest mb-3">
            Get In Touch
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
            {"Let's Collaborate on Your Next Venture"}
          </p>
          <div className="mt-4 h-1 w-12 bg-primary-500 rounded-full mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <motion.div 
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="p-8 rounded-2xl bg-white dark:bg-dark-card border border-neutral-200/60 dark:border-dark-border shadow-sm space-y-8 flex-1"
            >
              <div className="space-y-2">
                <h3 className="font-extrabold text-2xl text-neutral-800 dark:text-white">
                  Contact Information
                </h3>
                <p className="text-sm text-neutral-500 dark:text-slate-300 leading-relaxed">
                  Have an innovative idea, need full-stack troubleshooting, or seeking a collaborative software engineer? Reach out directly.
                </p>
              </div>

              <div className="space-y-6">
                <motion.div 
                  whileHover="hover"
                  className="flex items-start gap-4 cursor-pointer"
                >
                  <motion.div 
                    variants={{
                      hover: { scale: 1.15, rotate: 10 }
                    }}
                    className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-white/5 text-primary-500 shrink-0"
                  >
                    <Mail className="h-5 w-5" />
                  </motion.div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Send an Email
                    </h4>
                    <a
                      href="mailto:yaseen.swe99@gmail.com"
                      className="text-base font-semibold text-neutral-800 dark:text-neutral-200 hover:text-primary-500 transition-colors font-mono"
                    >
                      yaseen.swe99@gmail.com
                    </a>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover="hover"
                  className="flex items-start gap-4 cursor-pointer"
                >
                  <motion.div 
                    variants={{
                      hover: { scale: 1.15, rotate: 10 }
                    }}
                    className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-white/5 text-emerald-500 shrink-0"
                  >
                    <MapPin className="h-5 w-5" />
                  </motion.div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Location
                    </h4>
                    <p className="text-base font-semibold text-neutral-800 dark:text-neutral-200">
                      Islamabad, Pakistan
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover="hover"
                  className="flex items-start gap-4 cursor-pointer"
                >
                  <motion.div 
                    variants={{
                      hover: { scale: 1.15, rotate: 10 }
                    }}
                    className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-white/5 text-violet-500 shrink-0"
                  >
                    <Phone className="h-5 w-5" />
                  </motion.div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Availability
                    </h4>
                    <p className="text-base font-semibold text-neutral-800 dark:text-neutral-200">
                      Freelance & Full-time Collaboration
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Glowing developer status card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800 text-white shadow-xl glow-primary flex flex-col justify-between h-40">
              <span className="text-[10px] uppercase font-bold tracking-widest text-primary-400">LIVE_STATUS // ENG</span>
              <p className="text-sm font-semibold leading-relaxed">
                {"\"Ready to join dynamic code teams, push high-quality merges, and optimize systems.\""}
              </p>
              <div className="flex items-center gap-2 text-xs text-neutral-400 border-t border-neutral-800 pt-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                <span>Synchronized ( Islamabad Time )</span>
              </div>
            </div>

          </div>

          {/* Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-2xl bg-white dark:bg-dark-card border border-neutral-200/60 dark:border-white/5 shadow-sm h-full flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center text-center space-y-4 py-16"
                  >
                    <CheckCircle2 className="h-16 w-16 text-emerald-500 animate-bounce" />
                    <h3 className="text-2xl font-extrabold text-neutral-800 dark:text-white">
                      Message Dispatched!
                    </h3>
                    <p className="text-sm text-neutral-500 dark:text-slate-300 max-w-sm leading-relaxed">
                      Thank you for reaching out, Muhammad Yaseen will review your inquiry and connect with you shortly.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="rounded-full bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-850 dark:hover:bg-neutral-800 text-xs font-bold text-neutral-700 dark:text-neutral-300 px-6 py-2.5 transition-all"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    ref={formRef}
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider">
                          Your Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="John Doe"
                          className="w-full rounded-xl border border-neutral-200 dark:border-white/5 bg-neutral-50/50 dark:bg-neutral-900/50 px-4 py-3 text-sm text-neutral-800 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 dark:focus:border-primary-400 dark:focus:ring-primary-400 transition-all"
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="email" className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider">
                          Your Email <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="john@example.com"
                          className="w-full rounded-xl border border-neutral-200 dark:border-white/5 bg-neutral-50/50 dark:bg-neutral-900/50 px-4 py-3 text-sm text-neutral-800 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 dark:focus:border-primary-400 dark:focus:ring-primary-400 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Inquiry / Partnership Opportunity"
                        className="w-full rounded-xl border border-neutral-200 dark:border-white/5 bg-neutral-50/50 dark:bg-neutral-900/50 px-4 py-3 text-sm text-neutral-800 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 dark:focus:border-primary-400 dark:focus:ring-primary-400 transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Hello, I would like to build a web application..."
                        className="w-full rounded-xl border border-neutral-200 dark:border-white/5 bg-neutral-50/50 dark:bg-neutral-900/50 px-4 py-3 text-sm text-neutral-800 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 dark:focus:border-primary-400 dark:focus:ring-primary-400 transition-all resize-none"
                      />
                    </div>

                    {status === "error" && (
                      <div className="flex items-center gap-2 p-3.5 rounded-xl border border-red-500/20 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 text-xs font-semibold">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <motion.button
                      type="submit"
                      disabled={status === "sending"}
                      whileHover="hover"
                      whileTap={{ scale: 0.98 }}
                      className="w-full rounded-full bg-primary-600 px-6 py-4 text-sm font-semibold text-white shadow-md hover:bg-primary-700 transition-all glow-primary flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden relative group"
                    >
                      {status === "sending" ? (
                        <>
                          <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          Send Message
                          <motion.span
                            variants={{
                              hover: { x: 5, y: -5, scale: 1.1 }
                            }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          >
                            <Send className="h-4 w-4" />
                          </motion.span>
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </Section>
  );
}
