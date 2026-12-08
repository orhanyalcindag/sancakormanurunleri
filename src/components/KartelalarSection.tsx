"use client";

import React, { useState } from "react";
import { Palette, ExternalLink, MessageCircle, Layers, Sparkles } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/business-hours";

interface KartelalarSectionProps {
  whatsappNumber: string;
}

const KARTELALAR = [
  {
    brand: "Yıldız Entegre",
    title: "MDFLam & SuntaLam",
    description:
      "Gövde ve sabit mobilyalar için yüzlerce ahşap, taş ve düz renk melamin kaplı plaka seçeneği.",
    tags: ["Ahşap Desen", "Düz Renk", "Bute / Mat"],
    href: "https://www.yildizentegre.com/urunler/mdflam-suntalam",
    accentBar: "bg-[#1B4332]",
    brandText: "text-[#1B4332]",
    hoverBtn: "hover:bg-[#1B4332]",
  },
  {
    brand: "Yıldız Entegre",
    title: "Kapak Panel Grubu",
    description:
      "Mutfak ve banyo dolap kapakları için çizilmeye dayanıklı modern mat ve parlak kapak panelleri.",
    tags: ["Soft Touch", "High Gloss", "Özel Kapak"],
    href: "https://www.yildizentegre.com/urunler/kapak-panel",
    accentBar: "bg-[#2D6A4F]",
    brandText: "text-[#2D6A4F]",
    hoverBtn: "hover:bg-[#2D6A4F]",
  },
  {
    brand: "Yıldız Entegre",
    title: "Lak Panel Grubu",
    description:
      "Üst segment projelere özel ultra parlak ve derin mat lüks lak yüzey teknolojileri.",
    tags: ["Ayna Parlaklık", "Süper Mat", "Lüks Bitiş"],
    href: "https://www.yildizentegre.com/urunler/lak-panel",
    accentBar: "bg-[#5C3A21]",
    brandText: "text-[#5C3A21]",
    hoverBtn: "hover:bg-[#5C3A21]",
  },
  {
    brand: "Starwood",
    title: "Starwood Dekorlar",
    description:
      "Senkron dokulardan metalik serilere, mermer ve masif desenlere kadar eksiksiz Starwood koleksiyonu.",
    tags: ["Senkron Doku", "Metalik", "Doğa Serisi"],
    href: "https://www.starwood.com.tr/detay.php?PageName=dekorlar",
    accentBar: "bg-[#8B5A2B]",
    brandText: "text-[#8B5A2B]",
    hoverBtn: "hover:bg-[#8B5A2B]",
  },
];

const EXTRA_KARTELA_LINKS = [
  {
    brand: "Yıldız Entegre",
    label: "3D Sanal Kartela",
    href: "https://www.yildizentegre.com/3d-kartela",
  },
  {
    brand: "Yıldız Entegre",
    label: "Boyalı Panel",
    href: "https://www.yildizentegre.com/urunler/boyali-panel",
  },
  {
    brand: "Yıldız Entegre",
    label: "Kompakt Lam Panel",
    href: "https://www.yildizentegre.com/urunler/kompakt-yogunluklu-lam-panel",
  },
  {
    brand: "Starwood",
    label: "Ahşap Dekorlar",
    href: "https://www.starwood.com.tr/detay.php?PageName=dekorlar&kategori=Ah%C5%9Fap",
  },
  {
    brand: "Starwood",
    label: "Taş & Mermer",
    href: "https://www.starwood.com.tr/detay.php?PageName=dekorlar&kategori=Ta%C5%9F-Mermer",
  },
  {
    brand: "Starwood",
    label: "Düz Renkler",
    href: "https://www.starwood.com.tr/detay.php?PageName=dekorlar&kategori=D%C3%BCz+Renkler",
  },
  {
    brand: "Starwood",
    label: "Metalik Serisi",
    href: "https://www.starwood.com.tr/detay.php?PageName=dekorlar&kategori=Metalik",
  },
  {
    brand: "Starwood",
    label: "Tekstil & Fantazi",
    href: "https://www.starwood.com.tr/detay.php?PageName=dekorlar&kategori=Tekstil",
  },
];

export function KartelalarSection({ whatsappNumber }: KartelalarSectionProps) {
  const [colorCode, setColorCode] = useState("");

  const trimmedCode = colorCode.trim();
  const whatsappMessage = trimmedCode
    ? `Merhaba, karteladan seçtiğim "${trimmedCode}" renk kodu için stok ve fiyat bilgisi almak istiyorum.`
    : "Merhaba, karteladan seçtiğim renk kodu için stok ve fiyat bilgisi almak istiyorum.";

  const whatsappUrl = buildWhatsAppUrl(whatsappNumber, whatsappMessage);

  return (
    <section
      id="kartelalar"
      className="scroll-mt-36 py-16 sm:py-20 bg-white border-b border-[#8B5A2B]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFE9DF] text-[#5C3A21] px-3.5 py-1 text-xs font-bold uppercase tracking-wider border border-[#8B5A2B]/15">
            <Palette className="w-3.5 h-3.5 text-[#2D6A4F]" />
            <span>Resmi Üretici Koleksiyonları</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#5C3A21] tracking-tight">
            Dijital Renk ve Doku Kartelaları
          </h2>
          <p className="text-[#57534E] text-sm sm:text-base leading-relaxed">
            Stoklarımızdaki paneller Starwood ve Yıldız Entegre&apos;nin orijinal ürünleridir.
            Projeniz için aradığınız renk kodunu doğrudan üretici kartelalarından inceleyebilir, kodu
            bize WhatsApp&apos;tan ileterek hızlı stok ve fiyat bilgisi alabilirsiniz.
          </p>
        </div>

        {/* 4 Main Kartela Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {KARTELALAR.map((item) => (
            <article
              key={item.href}
              className="bg-[#F7F4EF]/65 rounded-2xl border border-[#8B5A2B]/15 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group overflow-hidden"
            >
              <div className="p-6 space-y-3">
                <div className={`h-1.5 w-12 ${item.accentBar} rounded-full`} />
                <div>
                  <span className={`text-xs font-bold uppercase tracking-wider ${item.brandText}`}>
                    {item.brand}
                  </span>
                  <h3 className="text-lg font-bold text-[#1E1B18] mt-1 group-hover:text-[#1B4332] transition-colors">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-white border border-[#8B5A2B]/15 text-[#5C3A21] px-2.5 py-0.5 rounded-lg text-[11px] font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 pt-0">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full inline-flex items-center justify-center gap-2 bg-[#1E1B18] ${item.hoverBtn} text-white font-semibold py-3 px-4 rounded-xl text-xs sm:text-sm transition-colors shadow-sm`}
                >
                  <span>Kartelayı Aç</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Sub-Collection Direct Links */}
        <div className="mt-8 rounded-2xl bg-[#F7F4EF] border border-[#8B5A2B]/15 p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5C3A21]">
            <Layers className="w-4 h-4 text-[#2D6A4F]" />
            <span>Alt Koleksiyon &amp; Kategori Kartela Bağlantıları</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {EXTRA_KARTELA_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-[#1B4332] text-[#1E1B18] hover:text-white border border-[#8B5A2B]/20 px-3.5 py-2 text-xs font-semibold transition-colors shadow-2xs"
              >
                <span className="opacity-70">{link.brand}:</span>
                <span>{link.label}</span>
                <ExternalLink className="w-3 h-3 opacity-75" />
              </a>
            ))}
          </div>
        </div>

        {/* Interactive WhatsApp Color Code Callout */}
        <div className="mt-8 bg-[#EFE9DF] border border-[#8B5A2B]/20 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Hızlı Renk Kodu Sorgulama</span>
            </div>
            <h3 className="text-lg font-bold text-[#5C3A21]">
              Karteladan Renginizi Belirlediniz mi?
            </h3>
            <p className="text-xs sm:text-sm text-[#57534E]">
              Seçtiğiniz markayı ve renk kodunu yazıp WhatsApp hattımıza iletin; stok durumu ve
              güncel plaka/kesim maliyetinizi hemen çıkaralım.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <input
              type="text"
              value={colorCode}
              onChange={(e) => setColorCode(e.target.value)}
              placeholder="Örn: Yıldız Vizon / Starwood 66"
              aria-label="Seçtiğiniz marka veya renk kodu"
              className="rounded-xl border border-[#8B5A2B]/25 bg-white px-4 py-3 text-sm text-[#1E1B18] placeholder:text-[#57534E]/70 focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/40 min-w-[230px]"
            />
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-semibold px-6 py-3.5 rounded-xl shadow-sm transition-colors text-sm whitespace-nowrap"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Renk Kodunu WhatsApp&apos;a Yazın</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
