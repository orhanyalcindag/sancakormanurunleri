import React from "react";
import { MapPin, Phone, MessageCircle, Clock, Navigation, CreditCard } from "lucide-react";
import { SiteSettings } from "@/lib/types";
import { buildWhatsAppUrl, getIstanbulBusinessStatus } from "@/lib/business-hours";

interface ContactSectionProps {
  settings: SiteSettings;
}

export function ContactSection({ settings }: ContactSectionProps) {
  const status = getIstanbulBusinessStatus(settings.workingHours);

  const mapQuery = encodeURIComponent(
    `Sancak Orman Ürünleri, ${settings.address}`
  );
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
  const embedMapUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Merhaba, Bayrampaşa mağazanızı ziyaret etmek / stok sormak istiyorum."
  );

  return (
    <section id="iletisim" className="scroll-mt-36 py-20 bg-[#EFE9DF]/70 border-t border-[#8B5A2B]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#2D6A4F]/10 text-[#1B4332] px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
              Bayrampaşa Depo &amp; Satış Merkezi
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#5C3A21] tracking-tight">
              İletişim &amp; Konum
            </h2>
            <p className="text-[#57534E]">
              Ürünlerimizi yerinde görmek, numune incelemek veya araç yüklemesi için Bayrampaşa
              Kartaltepe&apos;deki satış noktamızı ziyaret edebilirsiniz.
            </p>
          </div>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white px-5 py-3 text-sm font-semibold shadow-sm transition-colors self-start"
          >
            <Navigation className="w-4 h-4" />
            <span>Yol Tarifi Al</span>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Cards: Direct Contact & Weekly Hours */}
          <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
            {/* Click-to-Call & WhatsApp Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <a
                href={`tel:+${settings.whatsappNumber}`}
                className="group bg-white rounded-2xl p-5 border border-[#8B5A2B]/15 shadow-sm hover:shadow-md hover:border-[#2D6A4F]/40 transition-all flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1B4332] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8B5A2B]">
                    Telefonla Hemen Ara
                  </p>
                  <p className="text-lg font-bold text-[#1E1B18]">{settings.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-2xl p-5 border border-[#8B5A2B]/15 shadow-sm hover:shadow-md hover:border-[#25D366]/60 transition-all flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
                    WhatsApp Fiyat &amp; Stok Hattı
                  </p>
                  <p className="text-lg font-bold text-[#1E1B18]">Anında Mesaj Gönder</p>
                </div>
              </a>
            </div>

            {/* Address & Payment */}
            <div className="bg-white rounded-2xl p-5 border border-[#8B5A2B]/15 shadow-sm space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#8B5A2B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#5C3A21]">
                    Açık Adres
                  </p>
                  <p className="text-sm font-medium text-[#1E1B18] mt-0.5 leading-relaxed">
                    {settings.address}
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-[#EFE9DF] flex items-center gap-2.5 text-xs font-semibold text-[#2D6A4F]">
                <CreditCard className="w-4 h-4 shrink-0" />
                <span>Banka Kartı, Kredi Kartı ve Temassız (NFC) Ödeme Geçerlidir</span>
              </div>
            </div>

            {/* Weekly Working Hours Table */}
            <div className="bg-white rounded-2xl p-5 border border-[#8B5A2B]/15 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#1B4332]" />
                  <h3 className="text-sm font-bold text-[#5C3A21]">Haftalık Çalışma Saatleri</h3>
                </div>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    status.isOpen
                      ? "bg-[#52B788]/20 text-[#1B4332]"
                      : "bg-[#8B5A2B]/15 text-[#5C3A21]"
                  }`}
                >
                  {status.label}
                </span>
              </div>
              <ul className="divide-y divide-[#EFE9DF] text-sm">
                {settings.workingHours.map((item) => {
                  const isToday = item.dayIndex === status.currentDayIndex;
                  return (
                    <li
                      key={item.day}
                      className={`py-2 px-2.5 rounded-lg flex items-center justify-between ${
                        isToday
                          ? "bg-[#EFE9DF] font-bold text-[#1B4332]"
                          : "text-[#57534E]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        {isToday && (
                          <span className="w-2 h-2 rounded-full bg-[#2D6A4F]" />
                        )}
                        {item.day}
                        {isToday && (
                          <span className="text-[10px] uppercase tracking-wider bg-[#1B4332] text-white px-1.5 py-0.5 rounded">
                            Bugün
                          </span>
                        )}
                      </span>
                      <span className={item.isClosed ? "text-[#8B5A2B]" : ""}>
                        {item.hours}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right Embedded Google Maps */}
          <div className="lg:col-span-7 bg-white rounded-2xl overflow-hidden border border-[#8B5A2B]/15 shadow-sm min-h-[420px] flex flex-col">
            <iframe
              title="Sancak Orman Ürünleri Bayrampaşa Konum Haritası"
              src={embedMapUrl}
              className="w-full flex-1 min-h-[420px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
