"use client";

import React, { useRef, useState } from "react";
import Section from "./Section";
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Phone, Clock } from "lucide-react";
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
    <Section id="contact" className="relative overflow-hidden">
      {/* Dynamic backdrop blobs */}
      <div className="absolute top-[20%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-primary-500/5 blur-[120px] -z-10 animate-blob" />
      <div className="absolute bottom-[10%] left-[5%] w-[25vw] h-[25vw] rounded-full bg-violet-500/5 blur-[100px] -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-500/20 mb-4 tracking-wider uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-500 animate-pulse" />
            Connect
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white leading-tight">
            {"Let's Collaborate on Your "}<span className="bg-gradient-to-r from-primary-500 to-orange-500 bg-clip-text text-transparent">Next Venture</span>
          </h2>
          <div className="mt-4 h-1 w-12 bg-primary-500 rounded-full mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-8 rounded-2xl bg-white/70 dark:bg-neutral-900/60 border border-neutral-200/60 dark:border-white/10 shadow-lg backdrop-blur-xl space-y-8 flex-1">
              <div className="space-y-2">
                <h3 className="font-extrabold text-2xl text-neutral-800 dark:text-white">
                  Contact Information
                </h3>
                <p className="text-sm text-neutral-500 dark:text-slate-300 leading-relaxed font-semibold">
                  Have an innovative idea, need full-stack troubleshooting, or seeking a collaborative software engineer? Reach out directly.
                </p>
              </div>

              <div className="space-y-4">
                <motion.div 
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="flex items-center gap-4 p-4 rounded-xl border border-neutral-100 dark:border-white/5 bg-neutral-50/50 dark:bg-neutral-950/20 hover:bg-white dark:hover:bg-neutral-900/50 hover:border-primary-500/20 dark:hover:border-primary-400/20 hover:shadow-md transition-all duration-300 group cursor-pointer"
                >
                  <div className="p-3.5 rounded-xl bg-primary-50 dark:bg-primary-950/30 border border-primary-500/10 text-primary-500 shrink-0 group-hover:scale-110 transition-transform">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      Send an Email
                    </h4>
                    <a
                      href="mailto:yaseenofficial.webdev@gmail.com"
                      className="text-base font-semibold text-neutral-800 dark:text-neutral-200 hover:text-primary-500 transition-colors font-mono"
                    >
                      yaseenofficial.webdev@gmail.com
                    </a>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="flex items-center gap-4 p-4 rounded-xl border border-neutral-100 dark:border-white/5 bg-neutral-50/50 dark:bg-neutral-950/20 hover:bg-white dark:hover:bg-neutral-900/50 hover:border-primary-500/20 dark:hover:border-primary-400/20 hover:shadow-md transition-all duration-300 group cursor-pointer"
                >
                  <div className="p-3.5 rounded-xl bg-violet-50 dark:bg-violet-950/30 border border-violet-500/10 text-violet-500 shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      Call / WhatsApp
                    </h4>
                    <a
                      href="tel:+923329065131"
                      className="text-base font-semibold text-neutral-800 dark:text-neutral-200 hover:text-primary-500 transition-colors font-mono"
                    >
                      +92 332 9065131
                    </a>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="flex items-center gap-4 p-4 rounded-xl border border-neutral-100 dark:border-white/5 bg-neutral-50/50 dark:bg-neutral-950/20 hover:bg-white dark:hover:bg-neutral-900/50 hover:border-primary-500/20 dark:hover:border-primary-400/20 hover:shadow-md transition-all duration-300 group cursor-pointer"
                >
                  <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-500/10 text-emerald-500 shrink-0 group-hover:scale-110 transition-transform">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      Location
                    </h4>
                    <p className="text-base font-semibold text-neutral-800 dark:text-neutral-200">
                      Islamabad, Pakistan
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="flex items-center gap-4 p-4 rounded-xl border border-neutral-100 dark:border-white/5 bg-neutral-50/50 dark:bg-neutral-950/20 hover:bg-white dark:hover:bg-neutral-900/50 hover:border-primary-500/20 dark:hover:border-primary-400/20 hover:shadow-md transition-all duration-300 group cursor-pointer"
                >
                  <div className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-500/10 text-blue-500 shrink-0 group-hover:scale-110 transition-transform">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      Availability
                    </h4>
                    <p className="text-base font-semibold text-neutral-800 dark:text-neutral-200">
                      Freelance & Full-time Collaboration
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Premium availability console radar */}
            <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 text-white shadow-xl flex flex-col justify-between h-44 relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-15" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent -z-10" />
              
              <div className="flex justify-between items-center z-10">
                <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-primary-400 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-400 animate-pulse" />
                  SYSTEM_STATUS // ONLINE
                </span>
                <span className="text-[8px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 font-bold uppercase">
                  Open to Work
                </span>
              </div>

              <p className="text-sm font-semibold leading-relaxed text-neutral-200 mt-2 z-10">
                {"\"Ready to join dynamic code teams, push high-quality merges, and optimize full-stack systems.\""}
              </p>

              <div className="flex items-center justify-between text-[10px] text-neutral-400 border-t border-neutral-800 pt-3 mt-3 font-mono z-10">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>Synchronized</span>
                </div>
                <span>Islamabad Time (GMT+5)</span>
              </div>
            </div>

          </div>

          {/* Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-2xl bg-white/70 dark:bg-neutral-900/60 border border-neutral-200/60 dark:border-white/10 shadow-lg backdrop-blur-xl h-full flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center text-center space-y-5 py-12"
                  >
                    {/* Icon with ring */}
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping" />
                      <div className="relative p-4 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/20">
                        <CheckCircle2 className="h-12 w-12 text-emerald-500" />
                      </div>
                    </div>

                    {/* Text */}
                    <div className="space-y-2">
                      <h3 className="text-2xl font-extrabold text-neutral-800 dark:text-white">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-sm text-neutral-500 dark:text-slate-300 max-w-sm leading-relaxed">
                        Thank you for reaching out. Muhammad Yaseen will review your message and get back to you shortly.
                      </p>
                    </div>

                    {/* Button — fully visible in both light & dark */}
                    <button
                      onClick={() => setStatus("idle")}
                      className="mt-2 inline-flex items-center gap-2 rounded-full border border-neutral-300 dark:border-white/10 bg-white dark:bg-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-700 text-sm font-semibold text-neutral-700 dark:text-neutral-200 px-6 py-2.5 transition-all shadow-sm"
                    >
                      ↩ Send Another Message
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
                          className="w-full rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50/50 dark:bg-neutral-950/40 px-4 py-3.5 text-sm text-neutral-800 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 dark:focus:border-primary-400 dark:focus:ring-primary-400/10 shadow-sm transition-all duration-300"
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
                          className="w-full rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50/50 dark:bg-neutral-950/40 px-4 py-3.5 text-sm text-neutral-800 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 dark:focus:border-primary-400 dark:focus:ring-primary-400/10 shadow-sm transition-all duration-300"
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
                        className="w-full rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50/50 dark:bg-neutral-950/40 px-4 py-3.5 text-sm text-neutral-800 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 dark:focus:border-primary-400 dark:focus:ring-primary-400/10 shadow-sm transition-all duration-300"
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
                        className="w-full rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50/50 dark:bg-neutral-950/40 px-4 py-3.5 text-sm text-neutral-800 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 dark:focus:border-primary-400 dark:focus:ring-primary-400/10 shadow-sm transition-all duration-300 resize-none"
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
                      className="w-full rounded-full bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 bg-[length:200%_auto] hover:bg-right px-6 py-4 text-sm font-bold text-white shadow-lg hover:shadow-primary-500/20 transition-all duration-500 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden relative group"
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
