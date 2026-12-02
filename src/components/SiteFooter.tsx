import React from "react";
import Link from "next/link";
import { MapPin, Phone, Clock, CreditCard, MessageCircle, ArrowUpRight } from "lucide-react";
import { Category, SiteSettings } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/business-hours";
import { BrandLogo } from "./BrandLogo";

interface SiteFooterProps {
  settings: SiteSettings;
  categories: Category[];
}

export function SiteFooter({ settings, categories }: SiteFooterProps) {
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Merhaba, Sancak Orman Ürünleri hakkında bilgi almak istiyorum."
  );

  return (
    <footer className="relative bg-[#1B4332] text-[#F7F4EF] overflow-hidden">
      <div className="absolute inset-0 wood-grain-overlay pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/12">
          {/* Column 1: Brand Summary */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-white/80">
              İstanbul Bayrampaşa merkezli depomuzdan marangoz atölyelerine, mobilya üreticilerine,
              müteahhitlere ve bireysel müşterilere yüksek kaliteli kereste ve plaka ürünleri tedariği.
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-medium text-[#95D5B2] border border-white/10">
              <CreditCard className="w-4 h-4 shrink-0" />
              <span>Banka Kartı &amp; Temassız (NFC) Ödeme</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#95D5B2] mb-4">
              Hızlı Bağlantılar
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link href="/urunler" className="hover:text-white transition-colors">
                  Ürün Kataloğu
                </Link>
              </li>
              <li>
                <Link href="/#kartelalar" className="hover:text-white transition-colors">
                  Dijital Kartelalar
                </Link>
              </li>
              <li>
                <Link href="/#hizmetler" className="hover:text-white transition-colors">
                  Hizmetlerimiz
                </Link>
              </li>
              <li>
                <Link href="/hakkimizda" className="hover:text-white transition-colors">
                  Hakkımızda &amp; Neden Biz?
                </Link>
              </li>
              <li>
                <Link href="/#teklif-al" className="hover:text-white transition-colors">
                  Akıllı Teklif Talebi
                </Link>
              </li>
              <li>
                <Link href="/iletisim" className="hover:text-white transition-colors">
                  İletişim &amp; Yol Tarifi
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Product Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#95D5B2] mb-4">
              Ürün Grupları
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {categories.slice(0, 8).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/urunler?kategori=${encodeURIComponent(cat.slug)}`}
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>{cat.shortName}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#95D5B2]">
              İletişim &amp; Çalışma Saatleri
            </h3>
            <div className="space-y-3 text-sm text-white/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#52B788] shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#52B788] shrink-0" />
                <a
                  href={`tel:+${settings.whatsappNumber}`}
                  className="font-semibold hover:text-[#95D5B2] transition-colors"
                >
                  {settings.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#52B788] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs text-white/80">
                  <p>Pazartesi - Cuma: 08:00 - 18:00</p>
                  <p>Cumartesi: 08:00 - 13:00</p>
                  <p className="text-[#E8BD8C]">Pazar: Kapalı</p>
                </div>
              </div>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2D6A4F] hover:bg-[#52B788] hover:text-[#1B4332] text-white px-4 py-2.5 text-xs font-semibold transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp ile Stok Sor</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p>
            © {new Date().getFullYear()} {settings.companyName} ({settings.domain}). Tüm hakları saklıdır.
          </p>
          <div className="flex items-center gap-4">
            <span>Bayrampaşa / İstanbul</span>
            <Link
              href="/admin"
              className="text-white/55 hover:text-white underline-offset-4 hover:underline transition-colors"
            >
              Yönetim Paneli
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
