"use client";

import { MessageCircle } from "lucide-react";

interface Props {
  message?: string;
}

export default function WhatsAppButton({ message }: Props) {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER ?? "";
  const url = `https://wa.me/${waNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

  if (!waNumber) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110 group"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={28} className="text-white" />
      <span className="absolute right-16 bg-black/80 text-white text-xs px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        Contactar por WhatsApp
      </span>
    </a>
  );
}
