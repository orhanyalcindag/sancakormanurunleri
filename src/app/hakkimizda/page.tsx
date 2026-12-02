import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Truck, CreditCard, ShieldCheck, ArrowRight, MessageCircle } from "lucide-react";
import { getSettings } from "@/lib/store";
import { buildWhatsAppUrl } from "@/lib/business-hours";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Sancak Orman Ürünleri hakkında: Bayrampaşa merkezli toptan ve perakende kereste, MDF-Lam, plywood, OSB ve ahşap tedarik vizyonumuz.",
};

export default function HakkimizdaPage() {
  const settings = getSettings();
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Merhaba, Sancak Orman Ürünleri kurumsal tedarik ve ürün stokları hakkında görüşmek istiyorum."
  );

  return (
    <div className="py-12 sm:py-16 space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header Banner */}
        <div className="bg-[#1B4332] text-[#F7F4EF] rounded-2xl p-8 sm:p-12 relative overflow-hidden shadow-md">
          <div className="absolute inset-0 wood-grain-overlay pointer-events-none" />
          <div className="relative max-w-3xl space-y-4">
            <span className="inline-block rounded-full bg-white/10 text-[#95D5B2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
              Kurumsal Kimliğimiz
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {settings.aboutTitle}
            </h1>
            <p className="text-base text-[#EFE9DF]/90 leading-relaxed">{settings.aboutText}</p>
          </div>
        </div>

        {/* Two-column Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#8B5A2B]/20 shadow-lg bg-white">
              <img
                src="/images/about-warehouse.jpg"
                alt="Sancak Orman Ürünleri Depo ve Lojistik"
                className="w-full h-auto"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#5C3A21]">
              Hem Ustaların Hem Büyük Şantiyelerin Çözüm Ortağı
            </h2>
            <p className="text-[#57534E] leading-relaxed">{settings.aboutSecondaryText}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Kalite & Nem Kontrolü",
                  desc: "Fırınlanmış kereste ve E1 standartlı plakalar ile ölçü kararlılığı.",
                },
                {
                  icon: Truck,
                  title: "Bayrampaşa'dan Hızlı Sevkiyat",
                  desc: "Avrupa ve Anadolu yakasına hızlı, düzenli nakliye organizasyonu.",
                },
                {
                  icon: CreditCard,
                  title: "Kart & Temassız (NFC)",
                  desc: "Mağazamızda banka kartı ve temassız ödeme kolaylığı.",
                },
                {
                  icon: CheckCircle2,
                  title: "Şeffaf Stok & Fiyat",
                  desc: "WhatsApp üzerinden dakikalar içinde net fiyat ve yükleme bilgisi.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="bg-white rounded-xl p-4 border border-[#8B5A2B]/15 space-y-1.5 shadow-sm"
                  >
                    <Icon className="w-5 h-5 text-[#2D6A4F]" />
                    <h3 className="text-sm font-bold text-[#1B4332]">{card.title}</h3>
                    <p className="text-xs text-[#57534E] leading-relaxed">{card.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/urunler"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white px-5 py-3 text-sm font-semibold transition-colors"
              >
                <span>Ürün Kataloğunu İncele</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#2D6A4F]/30 bg-white hover:bg-[#EFE9DF] text-[#1B4332] px-5 py-3 text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#2D6A4F]" />
                <span>WhatsApp ile İletişime Geç</span>
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {settings.stats.map((stat) => (
            <div
              key={stat.id}
              className="bg-white rounded-2xl border border-[#8B5A2B]/15 p-6 text-center shadow-sm space-y-1"
            >
              <p
                className="text-3xl sm:text-4xl font-extrabold text-[#1B4332]"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                {stat.value}
                {stat.suffix}
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#57534E]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
