import React from "react";
import { Palette, ExternalLink, MessageCircle } from "lucide-react";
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

export function KartelalarSection({ whatsappNumber }: KartelalarSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(
    whatsappNumber,
    "Merhaba, karteladan seçtiğim renk kodu için stok ve fiyat bilgisi almak istiyorum."
  );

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

        {/* 4 Kartela Cards */}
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

        {/* WhatsApp Color Code Callout */}
        <div className="mt-10 bg-[#EFE9DF] border border-[#8B5A2B]/20 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="text-center sm:text-left space-y-1">
            <h3 className="text-lg font-bold text-[#5C3A21]">
              Karteladan Renginizi Belirlediniz mi?
            </h3>
            <p className="text-xs sm:text-sm text-[#57534E]">
              Seçtiğiniz markayı, renk kodunu ve tahmini plaka adedinizi WhatsApp hattımıza iletin;
              stok durumu ve güncel fiyat teklifinizi hemen paylaşalım.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-semibold px-6 py-3.5 rounded-xl shadow-sm transition-colors text-sm"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Renk Kodunu WhatsApp&apos;a Yazın</span>
          </a>
        </div>
      </div>
    </section>
  );
}
