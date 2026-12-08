import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  Truck,
  PackageCheck,
  CreditCard,
  Zap,
  Building2,
  Hammer,
  Ruler,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { getCategories, getProducts, getSettings } from "@/lib/store";
import { buildWhatsAppUrl } from "@/lib/business-hours";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { KartelalarSection } from "@/components/KartelalarSection";
import { RfqForm } from "@/components/RfqForm";
import { ContactSection } from "@/components/ContactSection";

export const dynamic = "force-dynamic";

const SERVICES = [
  {
    icon: Building2,
    title: "Toptan & Perakende Tedarik",
    desc: "Müteahhit şantiyelerine bağ/tır bazlı toptan yükleme, bireysel projelere ise tek plaka veya adet bazlı perakende satış.",
  },
  {
    icon: Hammer,
    title: "Marangoz & Atölye Çözümleri",
    desc: "Mobilya üreticileri için E1 sertifikalı ham MDF, renk uyumlu MDF-Lam, suntalam ve PVC kenar bandı sürekliliği.",
  },
  {
    icon: Truck,
    title: "Hızlı ve Güvenli Teslimat",
    desc: "Bayrampaşa merkez depomuzdan İstanbul içi tüm ilçelere kendi araçlarımız ve anlaşmalı nakliye ile hızlı sevkiyat.",
  },
  {
    icon: Ruler,
    title: "Ölçüye Göre Bilgilendirme & Danışmanlık",
    desc: "Projenizin statik yüküne, nem ortamına ve bütçesine en uygun ağaç türü ve plaka kalınlığı için uzman desteği.",
  },
  {
    icon: CreditCard,
    title: "Esnek Ödeme (Kart & NFC Temassız)",
    desc: "Nakit ve havale/EFT yanında mağazamızda banka kartı, kredi kartı ve temassız (NFC) ödeme kolaylığı.",
  },
  {
    icon: ShieldCheck,
    title: "Kurutulmuş & Standartlı Stok",
    desc: "Fırın kurusu nem dengesi kontrol edilmiş keresteler ve TSE/Avrupa normlarına uygun yapısal levhalar.",
  },
];

export default function HomePage() {
  const settings = getSettings();
  const categories = getCategories();
  const products = getProducts();

  const whatsappHeroUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Merhaba, Sancak Orman Ürünleri'nden hızlı fiyat teklifi ve stok bilgisi almak istiyorum."
  );

  return (
    <div>
      {/* B. HERO SECTION */}
      <section className="relative bg-[#1B4332] text-[#F7F4EF] overflow-hidden">
        {/* Background Photo + Gradient Overlay + Subtle Wood Grain */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 opacity-35"
          style={{ backgroundImage: "url('/images/hero-timber.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#1B4332]/95 via-[#1B4332]/82 to-[#5C3A21]/85"
          aria-hidden="true"
        />
        <div className="absolute inset-0 wood-grain-overlay pointer-events-none" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 sm:pt-24 sm:pb-16">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#95D5B2] backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bayrampaşa / İstanbul • Toptan &amp; Perakende Orman Ürünleri</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#F7F4EF]">
              {settings.heroTitle}
            </h1>

            <p className="text-base sm:text-lg text-[#EFE9DF]/90 leading-relaxed max-w-2xl">
              {settings.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/urunler"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#8B5A2B] hover:bg-[#A46B34] text-white px-6 py-4 text-sm sm:text-base font-bold shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5"
              >
                <span>Ürün Kataloğunu İncele</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/#kartelalar"
                className="inline-flex items-center gap-2 rounded-xl bg-white/12 hover:bg-white/20 border border-white/25 text-white px-5 py-4 text-sm sm:text-base font-semibold backdrop-blur-sm transition-all hover:-translate-y-0.5"
              >
                <span>Dijital Kartelalar</span>
              </Link>

              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#52B788] hover:bg-[#40916C] text-[#0D261C] hover:text-white px-6 py-4 text-sm sm:text-base font-bold shadow-lg shadow-black/15 transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Hemen Teklif Al</span>
              </a>
            </div>
          </div>

          {/* 4-Column Trust Strip */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              {
                icon: PackageCheck,
                title: "Geniş Stok Çeşidi",
                sub: "Kereste, MDF, Plywood, OSB & Deck",
              },
              {
                icon: Truck,
                title: "Hızlı Nakliye & Teslimat",
                sub: "Bayrampaşa'dan İstanbul içi sevkiyat",
              },
              {
                icon: CreditCard,
                title: "Kart & Temassız (NFC) Ödeme",
                sub: "Güvenli ve hızlı ödeme kolaylığı",
              },
              {
                icon: Zap,
                title: "WhatsApp ile Anında Fiyat",
                sub: "Tek tıkla güncel stok & metraj teklifi",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 flex items-center gap-3.5 hover:bg-white/15 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#52B788]/20 text-[#95D5B2] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white leading-snug">{item.title}</p>
                    <p className="text-xs text-white/75 mt-0.5">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* C1. 8 PRODUCT CATEGORIES SHOWCASE */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block rounded-full bg-[#EFE9DF] text-[#5C3A21] px-3.5 py-1 text-xs font-bold uppercase tracking-wider border border-[#8B5A2B]/15">
              8 Ana Ürün Grubu
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#5C3A21] tracking-tight">
              Orman Ürünleri Kategorilerimiz
            </h2>
            <p className="text-[#57534E]">
              Yapısal inşaat kerestelerinden ince mobilya plakalarına kadar her ihtiyaca yönelik
              sürekli stoklu ürün yelpazemiz.
            </p>
          </div>
          <Link
            href="/urunler"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1B4332] hover:text-[#2D6A4F] transition-colors self-start"
          >
            <span>Tüm Kataloğa Git</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/urunler?kategori=${encodeURIComponent(cat.slug)}`}
              className="group bg-white rounded-2xl border border-[#8B5A2B]/15 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="aspect-[16/10] bg-[#EFE9DF] overflow-hidden relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B18]/30 via-transparent to-transparent" />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <h3 className="text-base font-bold text-[#5C3A21] group-hover:text-[#1B4332] transition-colors leading-snug">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#57534E] mt-1.5 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2D6A4F] pt-1">
                  <span>Ürünleri İncele</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* C2. INTERACTIVE DYNAMIC CATALOG SECTION */}
      <section className="py-16 sm:py-20 bg-[#EFE9DF]/65 border-y border-[#8B5A2B]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block rounded-full bg-[#2D6A4F]/10 text-[#1B4332] px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
              Canlı Stok &amp; Arama
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#5C3A21] tracking-tight">
              Öne Çıkan Ürün Kataloğu
            </h2>
            <p className="text-[#57534E]">
              Kategori seçerek veya kalınlık/ebat arayarak aradığınız ürünü hemen bulun, tek tıkla
              WhatsApp&apos;tan güncel fiyat alın.
            </p>
          </div>

          <CatalogBrowser
            categories={categories}
            products={products}
            whatsappNumber={settings.whatsappNumber}
            limitForHome={6}
          />
        </div>
      </section>

      {/* C3. DIGITAL SWATCHES / KARTELALAR */}
      <KartelalarSection whatsappNumber={settings.whatsappNumber} />

      {/* D. SERVICES SECTION (#hizmetler) */}
      <section id="hizmetler" className="scroll-mt-36 py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block rounded-full bg-[#EFE9DF] text-[#5C3A21] px-3.5 py-1 text-xs font-bold uppercase tracking-wider border border-[#8B5A2B]/15">
            Profesyonel Tedarik Avantajları
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#5C3A21] tracking-tight">
            Hizmetlerimiz
          </h2>
          <p className="text-[#57534E]">
            Bireysel tamirat işlerinden büyük şantiyelere ve seri mobilya üreticilerine kadar her
            müşterimize aynı özenle hizmet veriyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.title}
                className="bg-white rounded-2xl p-6 border border-[#8B5A2B]/15 shadow-sm hover:shadow-lg hover:border-[#2D6A4F]/30 transition-all duration-300 space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#EFE9DF] text-[#5C3A21] flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[#8B5A2B]" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-[#1B4332]">{srv.title}</h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{srv.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* E. ABOUT US & STATS SECTION (#hakkimizda) */}
      <section id="hakkimizda" className="scroll-mt-36 py-16 sm:py-20 bg-[#1B4332] text-[#F7F4EF] relative overflow-hidden">
        <div className="absolute inset-0 wood-grain-overlay pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Image */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#132D21]">
                <img
                  src="/images/about-warehouse.jpg"
                  alt="Sancak Orman Ürünleri Bayrampaşa Depo ve Stok Alanı"
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-2 sm:right-6 rounded-2xl bg-[#8B5A2B] text-white px-5 py-3.5 shadow-xl border border-white/15">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#EFE9DF]/85">
                  Bayrampaşa Merkez
                </p>
                <p className="text-base font-bold">Doğrudan Depodan Tedarik</p>
              </div>
            </div>

            {/* Right Story */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block rounded-full bg-white/10 text-[#95D5B2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider border border-white/15">
                Hakkımızda &amp; Neden Biz?
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight text-white">
                {settings.aboutTitle}
              </h2>
              <p className="text-base text-[#EFE9DF]/90 leading-relaxed">
                {settings.aboutText}
              </p>
              <p className="text-sm text-[#EFE9DF]/80 leading-relaxed">
                {settings.aboutSecondaryText}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm">
                {[
                  "Ölçü ve Kalite Garantili Ürünler",
                  "Marangoz & Şantiyeye Özel Fiyat",
                  "Aynı Gün Hızlı Yükleme",
                  "Kart ve Temassız (NFC) Ödeme",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2 text-[#95D5B2] font-medium">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span className="text-white/90">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href="/hakkimizda"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#52B788] hover:bg-[#40916C] text-[#0D261C] hover:text-white px-5 py-3 text-sm font-bold transition-colors"
                >
                  <span>Kurumsal Yaklaşımımızı İncele</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Admin-Editable Stat Counters */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-white/15">
            {settings.stats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl bg-white/8 border border-white/10 p-5 text-center space-y-1"
              >
                <p
                  className="text-3xl sm:text-4xl font-extrabold text-[#95D5B2]"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  {stat.value}
                  {stat.suffix}
                </p>
                <p className="text-xs sm:text-sm text-white/80 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. SMART RFQ FORM SECTION (#teklif-al) */}
      <section id="teklif-al" className="scroll-mt-36 py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block rounded-full bg-[#2D6A4F]/10 text-[#1B4332] px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
              Akıllı Teklif Talebi (RFQ)
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#5C3A21] tracking-tight">
              Projeniz İçin Hızlı Fiyat Teklifi Alın
            </h2>
            <p className="text-[#57534E] leading-relaxed">
              İhtiyacınız olan ürün kategorilerini, tahmini adet veya metreküp miktarını ve teslimat
              ilçesini paylaşın; satış ekibimiz stok kontrolü yaparak size en rekabetçi fiyatla dönüş
              yapsın.
            </p>
            <div className="rounded-2xl bg-[#EFE9DF] border border-[#8B5A2B]/15 p-5 space-y-3 text-sm text-[#5C3A21]">
              <p className="font-bold">Nasıl Çalışır?</p>
              <ol className="space-y-2 text-xs sm:text-sm text-[#57534E] list-decimal list-inside">
                <li>Formu doldurup gönderin; talebiniz anında sistemimize kaydedilir.</li>
                <li>Dilerseniz tek tıkla aynı bilgileri WhatsApp&apos;tan ekibimize iletin.</li>
                <li>Güncel stok, kesim/teslimat planı ve fiyat teklifinizi hızlıca alın.</li>
              </ol>
            </div>
          </div>

          <div className="lg:col-span-7">
            <RfqForm categories={categories} whatsappNumber={settings.whatsappNumber} />
          </div>
        </div>
      </section>

      {/* G. CONTACT & MAP SECTION (#iletisim) */}
      <ContactSection settings={settings} />
    </div>
  );
}
