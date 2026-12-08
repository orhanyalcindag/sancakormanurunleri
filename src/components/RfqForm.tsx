"use client";

import React, { useState } from "react";
import { Send, MessageCircle, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { Category } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/business-hours";

interface RfqFormProps {
  categories: Category[];
  whatsappNumber: string;
}

const ISTANBUL_DISTRICTS = [
  "Bayrampaşa",
  "Esenler",
  "Gaziosmanpaşa",
  "Eyüpsultan",
  "Fatih",
  "Güngören",
  "Bağcılar",
  "Zeytinburnu",
  "Başakşehir",
  "Kağıthane",
  "Sultangazi",
  "Küçükçekmece",
  "Bakırköy",
  "Beşiktaş / Şişli",
  "Anadolu Yakası",
  "İstanbul Dışı / Nakliye Ambarı",
];

export function RfqForm({ categories, whatsappNumber }: RfqFormProps) {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [details, setDetails] = useState("");
  const [district, setDistrict] = useState("Bayrampaşa");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<{
    fullName: string;
    companyName: string;
    phone: string;
    categories: string[];
    details: string;
    district: string;
  } | null>(null);

  const toggleCategory = (catName: string) => {
    setSelectedCategories((prev) =>
      prev.includes(catName) ? prev.filter((item) => item !== catName) : [...prev, catName]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !phone.trim() || !details.trim()) {
      setError("Lütfen Ad Soyad, Telefon Numarası ve Ebat/Adet Notu alanlarını doldurun.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        fullName: fullName.trim(),
        companyName: companyName.trim(),
        phone: phone.trim(),
        categories:
          selectedCategories.length > 0 ? selectedCategories : ["Genel Ürün Talebi"],
        details: details.trim(),
        district,
      };

      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error || "Teklif talebi gönderilemedi.");
      }

      setSubmittedPayload(payload);
      setFullName("");
      setCompanyName("");
      setPhone("");
      setSelectedCategories([]);
      setDetails("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Bir hata oluştu.");
    } finally {
      setSubmitting(false);
    }
  };

  const getWhatsAppDirectUrl = () => {
    const data = submittedPayload ?? {
      fullName: fullName || "Müşteri",
      companyName,
      phone,
      categories: selectedCategories.length ? selectedCategories : ["Genel Ürün Talebi"],
      details,
      district,
    };
    const lines = [
      "Merhaba Sancak Orman Ürünleri, web siteniz üzerinden fiyat teklifi talep ediyorum:",
      `• Ad Soyad: ${data.fullName}`,
      data.companyName ? `• Firma: ${data.companyName}` : null,
      `• Telefon: ${data.phone}`,
      `• Ürün Grubu: ${data.categories.join(", ")}`,
      `• Teslimat İlçesi: ${data.district}`,
      `• Talep Detayı: ${data.details}`,
    ].filter(Boolean);

    return buildWhatsAppUrl(whatsappNumber, lines.join("\n"));
  };

  if (submittedPayload) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-[#52B788]/40 shadow-lg text-center space-y-5">
        <div className="w-14 h-14 rounded-full bg-[#52B788]/20 text-[#1B4332] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-[#1B4332]">Teklif Talebiniz Alındı</h3>
          <p className="text-sm text-[#57534E] max-w-md mx-auto leading-relaxed">
            Sayın <strong>{submittedPayload.fullName}</strong>, talebiniz satış ekibimize
            iletildi. En kısa sürede stok ve güncel fiyat teklifimizle dönüş yapacağız.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={getWhatsAppDirectUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1EB958] text-white px-6 py-3.5 text-sm font-semibold shadow-sm transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Aynı Bilgileri WhatsApp&apos;tan Gönder</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmittedPayload(null)}
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-[#8B5A2B]/25 bg-[#F7F4EF] hover:bg-[#EFE9DF] text-[#5C3A21] px-5 py-3.5 text-sm font-semibold transition-colors"
          >
            Yeni Talep Oluştur
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-6 sm:p-8 border border-[#8B5A2B]/15 shadow-lg space-y-6"
    >
      {error && (
        <div className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 p-3.5 text-xs font-medium text-red-800">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wide text-[#5C3A21]">
            Ad Soyad *
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Örn: Mehmet Demir"
            className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-4 py-3 text-sm text-[#1E1B18] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/40 focus:border-[#2D6A4F]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wide text-[#5C3A21]">
            Firma / Atölye Adı (Opsiyonel)
          </label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Örn: Demir Mobilya / Bireysel"
            className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-4 py-3 text-sm text-[#1E1B18] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/40 focus:border-[#2D6A4F]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wide text-[#5C3A21]">
            Telefon Numarası *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="05XX XXX XX XX"
            className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-4 py-3 text-sm text-[#1E1B18] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/40 focus:border-[#2D6A4F]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wide text-[#5C3A21]">
            Teslimat İlçesi
          </label>
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-4 py-3 text-sm text-[#1E1B18] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/40 focus:border-[#2D6A4F]"
          >
            {ISTANBUL_DISTRICTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Multi-select Product Categories */}
      <div className="space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wide text-[#5C3A21]">
          İlgilendiğiniz Ürün Kategorileri (Birden fazla seçebilirsiniz)
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategories.includes(cat.name);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => toggleCategory(cat.name)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${
                  active
                    ? "bg-[#1B4332] text-white border-[#1B4332] shadow-sm"
                    : "bg-[#F7F4EF] text-[#57534E] border-[#8B5A2B]/20 hover:bg-[#EFE9DF]"
                }`}
              >
                {active ? "✓ " : "+ "}
                {cat.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Details */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label className="block text-xs font-bold uppercase tracking-wide text-[#5C3A21]">
            Tahmini Ebat / Adet / Renk Kodu Notu *
          </label>
          <a
            href="/#kartelalar"
            className="text-xs font-semibold text-[#2D6A4F] hover:text-[#1B4332] underline underline-offset-2"
          >
            Dijital Kartelalara Bak →
          </a>
        </div>
        <textarea
          rows={4}
          required
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Örn: 30 plaka 18 mm Yıldız Entegre Vizon MDF-Lam, 15 adet 5x10x400 inşaatlık ladin kereste ve kenar bandı..."
          className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-4 py-3 text-sm text-[#1E1B18] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/40 focus:border-[#2D6A4F]"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] disabled:opacity-60 text-white px-6 py-3.5 text-sm font-semibold shadow-sm transition-all"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          <span>{submitting ? "Gönderiliyor..." : "Teklif Talebini Kaydet & Gönder"}</span>
        </button>

        <a
          href={getWhatsAppDirectUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#2D6A4F]/30 bg-[#EFE9DF] hover:bg-[#E4DACB] text-[#1B4332] px-5 py-3.5 text-sm font-semibold transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#2D6A4F]" />
          <span>Doğrudan WhatsApp ile Sor</span>
        </a>
      </div>
    </form>
  );
}
