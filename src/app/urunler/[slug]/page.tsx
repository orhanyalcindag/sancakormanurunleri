import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MessageCircle,
  Phone,
  CheckCircle2,
  Clock3,
  Layers,
  Ruler,
  Compass,
  CreditCard,
  Truck,
} from "lucide-react";
import { getCategories, getProductBySlug, getProducts, getSettings } from "@/lib/store";
import { buildWhatsAppUrl } from "@/lib/business-hours";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Ürün Bulunamadı" };
  }
  return {
    title: product.name,
    description: `${product.name} - ${product.shortSummary} Kalınlık: ${product.thickness}, Ebat: ${product.dimensions}. Bayrampaşa Sancak Orman Ürünleri.`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const settings = getSettings();
  const categories = getCategories();
  const allProducts = getProducts();

  const category = categories.find((c) => c.id === product.categoryId);
  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && p.categoryId === product.categoryId)
    .slice(0, 3);

  const fallbackRelated =
    relatedProducts.length > 0
      ? relatedProducts
      : allProducts.filter((p) => p.id !== product.id).slice(0, 3);

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Merhaba, "${product.name}" (${category?.shortName ?? ""}) ürünü için güncel fiyat ve stok bilgisi rica ediyorum.`
  );

  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#57534E]">
          <Link href="/" className="hover:text-[#1B4332]">
            Ana Sayfa
          </Link>
          <span>/</span>
          <Link href="/urunler" className="hover:text-[#1B4332]">
            Ürünler
          </Link>
          {category && (
            <>
              <span>/</span>
              <Link
                href={`/urunler?kategori=${encodeURIComponent(category.slug)}`}
                className="hover:text-[#1B4332]"
              >
                {category.shortName}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-[#1E1B18] font-semibold">{product.name}</span>
        </div>

        {/* Main Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Image */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#8B5A2B]/15 overflow-hidden shadow-sm">
            <div className="aspect-[4/3] bg-[#EFE9DF]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Info & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              {category && (
                <span className="rounded-lg bg-[#1B4332] text-white px-3 py-1 text-xs font-semibold">
                  {category.name}
                </span>
              )}
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold ${
                  product.stockStatus === "Stokta"
                    ? "bg-[#52B788]/25 text-[#1B4332]"
                    : "bg-[#8B5A2B]/20 text-[#5C3A21]"
                }`}
              >
                {product.stockStatus === "Stokta" ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <Clock3 className="w-3.5 h-3.5" />
                )}
                {product.stockStatus}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#5C3A21] leading-tight">
                {product.name}
              </h1>
              <p className="text-base text-[#57534E] leading-relaxed">{product.description}</p>
            </div>

            {/* Key Summary Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-white rounded-xl p-3.5 border border-[#8B5A2B]/15 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-[#8B5A2B]">
                  <Layers className="w-3.5 h-3.5" />
                  Kalınlık
                </span>
                <p className="text-xs font-bold text-[#1E1B18]">{product.thickness}</p>
              </div>
              <div className="bg-white rounded-xl p-3.5 border border-[#8B5A2B]/15 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-[#8B5A2B]">
                  <Ruler className="w-3.5 h-3.5" />
                  Ebat
                </span>
                <p className="text-xs font-bold text-[#1E1B18]">{product.dimensions}</p>
              </div>
              <div className="bg-white rounded-xl p-3.5 border border-[#8B5A2B]/15 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-[#8B5A2B]">
                  <Compass className="w-3.5 h-3.5" />
                  Kullanım
                </span>
                <p className="text-xs font-bold text-[#1E1B18]">{product.usageArea}</p>
              </div>
            </div>

            {/* Technical Specs Table */}
            <div className="bg-white rounded-2xl border border-[#8B5A2B]/15 overflow-hidden shadow-sm">
              <div className="px-5 py-3 bg-[#EFE9DF] text-xs font-bold uppercase tracking-wider text-[#5C3A21]">
                Teknik Özellikler Tablosu
              </div>
              <dl className="divide-y divide-[#EFE9DF] text-sm">
                <div className="px-5 py-3 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Kalınlık Seçenekleri</dt>
                  <dd className="font-semibold text-[#1E1B18] text-right">{product.thickness}</dd>
                </div>
                <div className="px-5 py-3 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Standart Ebatlar</dt>
                  <dd className="font-semibold text-[#1E1B18] text-right">{product.dimensions}</dd>
                </div>
                {product.specs.map((spec, idx) => (
                  <div key={idx} className="px-5 py-3 flex justify-between gap-4">
                    <dt className="text-[#57534E]">{spec.label}</dt>
                    <dd className="font-semibold text-[#1E1B18] text-right">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white px-6 py-4 text-sm font-bold shadow-sm transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp&apos;tan Fiyat &amp; Stok Sor</span>
              </a>
              <a
                href={`tel:+${settings.whatsappNumber}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#8B5A2B]/30 bg-white hover:bg-[#EFE9DF] text-[#5C3A21] px-5 py-4 text-sm font-bold transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{settings.phoneDisplay}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-[#57534E]">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#2D6A4F]" />
                İstanbul içi hızlı nakliye
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#8B5A2B]" />
                Banka Kartı &amp; NFC Temassız Ödeme
              </span>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {fallbackRelated.length > 0 && (
          <div className="pt-8 border-t border-[#8B5A2B]/15 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#5C3A21]">İlgili Ürünler</h2>
              <Link
                href="/urunler"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:text-[#2D6A4F]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kataloğa Dön</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {fallbackRelated.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/urunler/${rel.slug}`}
                  className="group bg-white rounded-2xl border border-[#8B5A2B]/15 overflow-hidden shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="aspect-[4/3] bg-[#EFE9DF] overflow-hidden">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 space-y-1.5">
                    <h3 className="font-bold text-[#5C3A21] group-hover:text-[#1B4332]">
                      {rel.name}
                    </h3>
                    <p className="text-xs text-[#57534E] line-clamp-2">{rel.shortSummary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
