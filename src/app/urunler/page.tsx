import React from "react";
import type { Metadata } from "next";
import { getCategories, getProducts, getSettings } from "@/lib/store";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { KartelalarSection } from "@/components/KartelalarSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ürün Kataloğu",
  description:
    "Sancak Orman Ürünleri kataloğu: İnşaatlık ve doğramalık kereste, MDF-Lam, suntalam, film kaplı plywood, marin kontrplak, OSB-3, lambri, decking ve kenar bantları.",
};

export default async function UrunlerPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  const params = await searchParams;
  const settings = getSettings();
  const categories = getCategories();
  const products = getProducts();

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Page Header */}
        <div className="bg-[#1B4332] text-[#F7F4EF] rounded-2xl p-8 sm:p-10 relative overflow-hidden shadow-md">
          <div className="absolute inset-0 wood-grain-overlay pointer-events-none" />
          <div className="relative max-w-2xl space-y-3">
            <span className="inline-block rounded-full bg-white/10 text-[#95D5B2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
              Sancak Orman Ürünleri Kataloğu
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Tüm Ürünler &amp; Stok Durumu
            </h1>
            <p className="text-sm sm:text-base text-[#EFE9DF]/85 leading-relaxed">
              Bayrampaşa depomuzda bulunan kereste, plaka ve yardımcı ahşap ürünlerini kategoriye göre
              filtreleyin, teknik ölçülerini inceleyin ve tek tıkla WhatsApp&apos;tan güncel fiyat sorun.
            </p>
          </div>
        </div>

        <CatalogBrowser
          categories={categories}
          products={products}
          whatsappNumber={settings.whatsappNumber}
          initialCategorySlug={params.kategori || "all"}
        />
      </div>

      <div className="mt-16">
        <KartelalarSection whatsappNumber={settings.whatsappNumber} />
      </div>
    </div>
  );
}
