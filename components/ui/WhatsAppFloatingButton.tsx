"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppLink, getGeneralWhatsAppMessage } from "@/lib/whatsapp";
import { motion } from "framer-motion";

export function WhatsAppFloatingButton() {
  return (
    <motion.a
      href={getWhatsAppLink(getGeneralWhatsAppMessage())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter sur WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)] sm:bottom-8 sm:right-8"
    >
      <MessageCircle size={26} fill="white" />
    </motion.a>
  );
}
