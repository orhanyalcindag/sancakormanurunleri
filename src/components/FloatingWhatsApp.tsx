"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/business-hours";

interface FloatingWhatsAppProps {
  whatsappNumber: string;
}

export function FloatingWhatsApp({ whatsappNumber }: FloatingWhatsAppProps) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const href = buildWhatsAppUrl(
    whatsappNumber,
    "Merhaba, Sancak Orman Ürünleri'nden fiyat ve stok bilgisi almak istiyorum."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile Hızlı Teklif ve Stok Sorgula"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EB958] text-white px-3.5 py-3 shadow-lg shadow-[#1B4332]/25 transition-all duration-300 hover:scale-105 animate-float-gentle"
    >
      <MessageCircle className="w-5 h-5 shrink-0 fill-white/20" />
      <span className="hidden md:inline text-xs font-bold tracking-tight pr-0.5">
        WhatsApp Teklif
      </span>
    </a>
  );
}
