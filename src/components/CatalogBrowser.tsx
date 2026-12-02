"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  MessageCircle,
  Layers,
  Ruler,
  CheckCircle2,
  Clock3,
  Eye,
  X,
  ArrowRight,
  Package,
} from "lucide-react";
import { Category, Product } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/business-hours";

interface CatalogBrowserProps {
  categories: Category[];
  products: Product[];
  whatsappNumber: string;
  initialCategorySlug?: string;
  limitForHome?: number;
}

export function CatalogBrowser({
  categories,
  products,
  whatsappNumber,
  initialCategorySlug = "all",
  limitForHome,
}: CatalogBrowserProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(initialCategorySlug);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [stockFilter, setStockFilter] = useState<"all" | "Stokta" | "Siparişle">("all");
  const [modalProduct, setModalProduct] = useState<Product | null>(null);

  const categoryMap = useMemo(() => {
    const map = new Map<string, Category>();
    categories.forEach((c) => map.set(c.id, c));
    return map;
  }, [categories]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
    const activeCat = categories.find((c) => c.slug === selectedSlug);

    return products.filter((prod) => {
      if (activeCat && prod.categoryId !== activeCat.id) return false;
      if (stockFilter !== "all" && prod.stockStatus !== stockFilter) return false;
      if (!q) return true;

      const catName = categoryMap.get(prod.categoryId)?.name ?? "";
      const haystack = `${prod.name} ${prod.shortSummary} ${prod.usageArea} ${prod.thickness} ${prod.dimensions} ${catName}`.toLocaleLowerCase(
        "tr-TR"
      );
      return haystack.includes(q);
    });
  }, [products, categories, selectedSlug, searchQuery, stockFilter, categoryMap]);

  const displayedProducts = limitForHome
    ? filteredProducts.slice(0, limitForHome)
    : filteredProducts;

  const getProductWhatsAppUrl = (product: Product) => {
    const catName = categoryMap.get(product.categoryId)?.shortName ?? "Ürün";
    const msg = `Merhaba, Sancak Orman Ürünleri kataloğundan "${product.name}" (${catName}) hakkında güncel fiyat ve stok bilgisi almak istiyorum.`;
    return buildWhatsAppUrl(whatsappNumber, msg);
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#8B5A2B]/15 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#57534E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ürün, kalınlık, ebat veya kullanım alanı ara (örn: MDF, 18 mm, Plywood, Çam)..."
              className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 pl-10 pr-4 py-2.5 text-sm text-[#1E1B18] placeholder:text-[#57534E]/70 focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/40 focus:border-[#2D6A4F]"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {(["all", "Stokta", "Siparişle"] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStockFilter(status)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  stockFilter === status
                    ? "bg-[#1B4332] text-white shadow-sm"
                    : "bg-[#EFE9DF] text-[#5C3A21] hover:bg-[#E2D9CB]"
                }`}
              >
                {status === "all" ? "Tüm Stoklar" : status}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedSlug("all")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              selectedSlug === "all"
                ? "bg-[#2D6A4F] text-white shadow-sm"
                : "bg-[#F7F4EF] text-[#57534E] hover:bg-[#EFE9DF] hover:text-[#1E1B18] border border-[#8B5A2B]/15"
            }`}
          >
            Tümü ({products.length})
          </button>
          {categories.map((cat) => {
            const count = products.filter((p) => p.categoryId === cat.id).length;
            const active = selectedSlug === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedSlug(cat.slug)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  active
                    ? "bg-[#2D6A4F] text-white shadow-sm"
                    : "bg-[#F7F4EF] text-[#57534E] hover:bg-[#EFE9DF] hover:text-[#1E1B18] border border-[#8B5A2B]/15"
                }`}
              >
                {cat.shortName} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      {displayedProducts.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#8B5A2B]/15 p-12 text-center space-y-3">
          <Package className="w-10 h-10 text-[#8B5A2B] mx-auto opacity-70" />
          <h3 className="text-lg font-bold text-[#5C3A21]">Eşleşen ürün bulunamadı</h3>
          <p className="text-sm text-[#57534E] max-w-md mx-auto">
            Arama teriminizi temizleyebilir veya özel ebat ve ürün talepleriniz için doğrudan WhatsApp
            hattımızdan stok sorabilirsiniz.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedSlug("all");
              setSearchQuery("");
              setStockFilter("all");
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-[#1B4332] text-white px-4 py-2 text-xs font-semibold"
          >
            Filtreleri Sıfırla
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProducts.map((product) => {
            const category = categoryMap.get(product.categoryId);
            return (
              <article
                key={product.id}
                className="group bg-white rounded-2xl border border-[#8B5A2B]/15 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {/* Product Visual */}
                <div className="relative aspect-[4/3] bg-[#EFE9DF] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="rounded-lg bg-[#1B4332]/90 backdrop-blur-sm text-white px-2.5 py-1 text-[11px] font-semibold">
                      {category?.shortName ?? "Ürün"}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm ${
                        product.stockStatus === "Stokta"
                          ? "bg-[#52B788]/90 text-[#0B251A]"
                          : "bg-[#8B5A2B]/90 text-white"
                      }`}
                    >
                      {product.stockStatus === "Stokta" ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <Clock3 className="w-3 h-3" />
                      )}
                      {product.stockStatus}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <Link href={`/urunler/${product.slug}`} className="block">
                      <h3 className="text-lg font-bold text-[#5C3A21] group-hover:text-[#1B4332] transition-colors leading-snug">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-[#57534E] line-clamp-2 leading-relaxed">
                      {product.shortSummary}
                    </p>

                    <div className="pt-2 space-y-1.5 text-xs text-[#57534E] border-t border-[#EFE9DF]">
                      <div className="flex items-start gap-2">
                        <Layers className="w-3.5 h-3.5 text-[#8B5A2B] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-[#1E1B18]">Kalınlık:</strong> {product.thickness}
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Ruler className="w-3.5 h-3.5 text-[#8B5A2B] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-[#1E1B18]">Ebat:</strong> {product.dimensions}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="pt-2 flex items-center gap-2">
                    <a
                      href={getProductWhatsAppUrl(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white px-3.5 py-2.5 text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>WhatsApp&apos;tan Fiyat &amp; Stok Sor</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setModalProduct(product)}
                      className="inline-flex items-center justify-center rounded-xl border border-[#8B5A2B]/25 bg-[#F7F4EF] hover:bg-[#EFE9DF] text-[#5C3A21] p-2.5 transition-colors"
                      title="Hızlı Teknik Önizleme"
                      aria-label={`${product.name} teknik özelliklerini incele`}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Optional CTA to Full Catalog */}
      {limitForHome && filteredProducts.length > limitForHome && (
        <div className="text-center pt-2">
          <Link
            href="/urunler"
            className="inline-flex items-center gap-2 rounded-xl bg-[#5C3A21] hover:bg-[#462A16] text-white px-6 py-3.5 text-sm font-semibold shadow-sm transition-all"
          >
            <span>Tüm Ürün Kataloğunu Gör ({filteredProducts.length} Ürün)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Quick Detail Modal */}
      {modalProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B18]/60 backdrop-blur-sm"
          onClick={() => setModalProduct(null)}
        >
          <div
            className="bg-[#F7F4EF] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#8B5A2B]/20 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#1B4332] text-white">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#95D5B2]">
                  {categoryMap.get(modalProduct.categoryId)?.name}
                </span>
                <h3 className="text-lg font-bold leading-snug">{modalProduct.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setModalProduct(null)}
                className="rounded-lg p-1.5 hover:bg-white/15 transition-colors"
                aria-label="Kapat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#EFE9DF] border border-[#8B5A2B]/15">
                  <img
                    src={modalProduct.image}
                    alt={modalProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold ${
                      modalProduct.stockStatus === "Stokta"
                        ? "bg-[#52B788]/25 text-[#1B4332]"
                        : "bg-[#8B5A2B]/20 text-[#5C3A21]"
                    }`}
                  >
                    {modalProduct.stockStatus === "Stokta" ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Clock3 className="w-3.5 h-3.5" />
                    )}
                    Durum: {modalProduct.stockStatus}
                  </span>
                  <p className="text-sm text-[#57534E] leading-relaxed">
                    {modalProduct.description}
                  </p>
                  <p className="text-xs text-[#5C3A21] font-medium">
                    <strong>Kullanım Alanı:</strong> {modalProduct.usageArea}
                  </p>
                </div>
              </div>

              {/* Technical Specs Table */}
              <div className="bg-white rounded-xl border border-[#8B5A2B]/15 overflow-hidden">
                <div className="px-4 py-2.5 bg-[#EFE9DF] text-xs font-bold uppercase tracking-wider text-[#5C3A21]">
                  Teknik Özellikler
                </div>
                <dl className="divide-y divide-[#EFE9DF] text-sm">
                  <div className="px-4 py-2.5 flex justify-between gap-4">
                    <dt className="font-medium text-[#57534E]">Kalınlık</dt>
                    <dd className="font-semibold text-[#1E1B18] text-right">
                      {modalProduct.thickness}
                    </dd>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between gap-4">
                    <dt className="font-medium text-[#57534E]">Ebat</dt>
                    <dd className="font-semibold text-[#1E1B18] text-right">
                      {modalProduct.dimensions}
                    </dd>
                  </div>
                  {modalProduct.specs.map((spec, idx) => (
                    <div key={idx} className="px-4 py-2.5 flex justify-between gap-4">
                      <dt className="font-medium text-[#57534E]">{spec.label}</dt>
                      <dd className="font-semibold text-[#1E1B18] text-right">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="px-6 py-4 bg-white border-t border-[#8B5A2B]/15 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/urunler/${modalProduct.slug}`}
                onClick={() => setModalProduct(null)}
                className="text-sm font-semibold text-[#5C3A21] hover:text-[#1B4332] inline-flex items-center gap-1.5"
              >
                <span>Detay Sayfasına Git</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={getProductWhatsAppUrl(modalProduct)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp&apos;tan Fiyat &amp; Stok Sor</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
