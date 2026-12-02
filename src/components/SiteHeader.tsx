"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Clock, Phone, Menu, X, MessageCircle, Megaphone } from "lucide-react";
import { SiteSettings } from "@/lib/types";
import { BusinessStatus, buildWhatsAppUrl } from "@/lib/business-hours";
import { BrandLogo } from "./BrandLogo";
import { LiveStatusBadge } from "./LiveStatusBadge";

interface SiteHeaderProps {
  settings: SiteSettings;
  initialStatus: BusinessStatus;
}

const NAV_LINKS = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/urunler", label: "Ürünler" },
  { href: "/#kartelalar", label: "Dijital Kartelalar" },
  { href: "/#hizmetler", label: "Hizmetler" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/#teklif-al", label: "Teklif Al" },
  { href: "/iletisim", label: "İletişim" },
];

export function SiteHeader({ settings, initialStatus }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Merhaba, Sancak Orman Ürünleri'nden fiyat teklifi ve stok bilgisi almak istiyorum."
  );

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* Optional Admin-Controlled Announcement Strip */}
      {settings.announcementActive && settings.announcementText && (
        <div className="bg-[#5C3A21] text-[#F7F4EF] text-xs py-1.5 px-4 text-center">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 font-medium">
            <Megaphone className="w-3.5 h-3.5 text-[#E8BD8C] shrink-0" />
            <span className="truncate">{settings.announcementText}</span>
          </div>
        </div>
      )}

      {/* Top Info Bar */}
      <div className="bg-[#1B4332] text-[#F7F4EF] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <MapPin className="w-3.5 h-3.5 text-[#52B788] shrink-0" />
              <span>{settings.districtCity}</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-white/80">
              <Clock className="w-3.5 h-3.5 text-[#52B788] shrink-0" />
              <span>Pzt-Cum 08:00-18:00 • Cmt 08:00-13:00</span>
            </span>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <LiveStatusBadge
              workingHours={settings.workingHours}
              initialStatus={initialStatus}
            />
            <a
              href={`tel:+${settings.whatsappNumber}`}
              className="inline-flex items-center gap-1.5 font-semibold text-[#F7F4EF] hover:text-[#95D5B2] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#52B788]" />
              <span>{settings.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-[#F7F4EF]/95 backdrop-blur-md border-b border-[#8B5A2B]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
          <Link href="/" className="focus:outline-none" aria-label="Sancak Orman Ürünleri Ana Sayfa">
            <BrandLogo variant="dark" />
          </Link>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Ana Menü">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-[#1E1B18] hover:text-[#2D6A4F] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#2D6A4F] after:transition-all hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white px-4 py-2.5 text-sm font-semibold shadow-sm hover:shadow transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp&apos;tan Teklif Al</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center rounded-xl p-2.5 text-[#1B4332] bg-[#EFE9DF] hover:bg-[#E2D8C8] transition-colors"
              aria-label={mobileOpen ? "Menüyü Kapat" : "Menüyü Aç"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#8B5A2B]/15 bg-[#F7F4EF] px-4 py-4 space-y-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-[#1E1B18] hover:bg-[#EFE9DF] hover:text-[#1B4332] transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2D6A4F] text-white px-4 py-3 text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp&apos;tan Teklif Al</span>
              </a>
              <a
                href={`tel:+${settings.whatsappNumber}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#8B5A2B]/30 bg-white text-[#5C3A21] px-4 py-3 text-sm font-semibold"
              >
                <Phone className="w-4 h-4" />
                <span>Hemen Ara: {settings.phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
