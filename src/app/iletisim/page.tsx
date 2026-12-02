import React from "react";
import type { Metadata } from "next";
import { getCategories, getSettings } from "@/lib/store";
import { ContactSection } from "@/components/ContactSection";
import { RfqForm } from "@/components/RfqForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "İletişim & Yol Tarifi",
  description:
    "Sancak Orman Ürünleri iletişim bilgileri: Kartaltepe Mah., 50. Yıl Cd. No:102/A, Bayrampaşa / İstanbul. Telefon & WhatsApp: +90 544 144 43 22.",
};

export default function IletisimPage() {
  const settings = getSettings();
  const categories = getCategories();

  return (
    <div>
      <ContactSection settings={settings} />

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#5C3A21]">
            Hızlı Teklif &amp; İletişim Formu
          </h2>
          <p className="text-sm text-[#57534E]">
            Ölçü, adet ve teslimat ilçesi bilgilerinizi bırakın; ekibimiz size hemen dönüş yapsın.
          </p>
        </div>
        <RfqForm categories={categories} whatsappNumber={settings.whatsappNumber} />
      </section>
    </div>
  );
}
