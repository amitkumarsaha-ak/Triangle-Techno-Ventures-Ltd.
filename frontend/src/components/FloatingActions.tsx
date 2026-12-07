"use client";

import React from "react";
import { Mail, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { SITE_INFO } from "@/data/site";

export function FloatingActions() {
  const whatsappUrl = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    SITE_INFO.whatsappMessage
  )}`;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col gap-2.5 sm:gap-3">
      {/* Email Button with gentle attention pulse */}
      <div className="relative">
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.38, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="absolute inset-0 rounded-full bg-brand-red pointer-events-none"
        />
        <motion.a
          href={`mailto:${SITE_INFO.email}?subject=Fire%20Safety%20Inquiry%20-%20TTVL`}
          aria-label="Send Email"
          title={`Email: ${SITE_INFO.email}`}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="relative group flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-brand-dark hover:bg-brand-red text-white shadow-lg border border-white/15 transition-colors duration-200"
        >
          <Mail className="w-5 h-5" />
        </motion.a>
      </div>

      {/* WhatsApp Button with gentle attention pulse */}
      <div className="relative">
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.42, 1], opacity: [0.45, 0, 0.45] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 rounded-full bg-[#25D366] pointer-events-none"
        />
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="WhatsApp Sales & Support"
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="relative group flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-lg transition-colors duration-200"
        >
          <MessageCircle className="w-6 h-6" />
        </motion.a>
      </div>
    </div>
  );
}
