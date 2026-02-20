import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappNumber = "923146639301";
  const ceoName = "Kinza Bilal";

  return (
    <div className="fixed bottom-8 right-8 z-[9999] font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="mb-4 w-72 bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
          >

            <div className="bg-[#075e54] p-4 text-white flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-[#075e54] font-bold">
                  KB
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#075e54] rounded-full animate-pulse"></span>
              </div>
              <div>
                <h4 className="font-bold text-sm">{ceoName}</h4>
                <p className="text-[10px] opacity-80 uppercase tracking-widest font-bold">Typically replies in 1h</p>
              </div>
            </div>

            <div className="p-5 bg-[#e5ddd5]">
              <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm text-sm text-gray-700">
                Hi there! 👋 <br />
                I'm **{ceoName}**. How can I help you with your sports booking today?
              </div>
            </div>

            <div className="p-3 bg-white">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi ${ceoName}, I want to book a sports slot.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-[#25d366] text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#128c7e] transition-all shadow-md"
              >
                <Send size={16} />
                Chat with {ceoName}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl transition-colors ${isOpen ? "bg-gray-800" : "bg-[#25d366]"
          }`}
      >
        {isOpen ? <X size={32} /> : <MessageCircle size={32} />}

        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full animate-bounce">
            1
          </span>
        )}
      </motion.button>
    </div>
  );
}
