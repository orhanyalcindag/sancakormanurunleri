# Sancak Orman Ürünleri — Kurumsal Web Sitesi ve Ürün Kataloğu

İstanbul Bayrampaşa merkezli **Sancak Orman Ürünleri** (`sancakormanurunleri.com`) için Next.js (App Router), React, TypeScript ve Tailwind CSS ile geliştirilmiş modern kurumsal web sitesi, dinamik ürün kataloğu ve `/admin` yönetim paneli.

## Özellikler

- **Kurumsal Tasarım:** Orman yeşili (`#1B4332`, `#2D6A4F`, `#52B788`) ve ahşap kahverengisi (`#5C3A21`, `#8B5A2B`) paleti, `Outfit` ve `Plus Jakarta Sans` tipografisi.
- **Canlı İşletme Durumu:** `Europe/Istanbul` saat dilimine göre otomatik hesaplanan *"Şu An Açık / Kapalı"* üst bilgi göstergesi.
- **Dinamik Ürün Kataloğu (`/urunler` & `/urunler/[slug]`):** 8 ana kategori, canlı arama, stok durumu filtreleme, teknik özellikler tablosu ve tek tıkla ürün adına özel WhatsApp teklif linki.
- **Akıllı Teklif Talebi (RFQ) Formu (`#teklif-al`):** Veritabanına (`data/db.json`) otomatik kayıt ve tek tıkla WhatsApp üzerinden iletim.
- **Yönetim Paneli (`/admin`):**
  - Güvenli oturum girişi (HTTP-only imzalı çerez).
  - Ürün ve kategori ekleme/düzenleme/silme, stok durumu güncelleme, görsel yükleme.
  - Gelen teklif taleplerini (`Yeni`, `İncelendi`, `Teklif Verildi`) yönetme ve tek tıkla müşteriye WhatsApp dönüşü.
  - Duyuru bandı, Hero/Hakkımızda metinleri, istatistik sayaçları ve çalışma saatlerini panelden düzenleme.

## Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

Production derlemesi için:

```bash
npm run build
npm run start
```

## Ortam Değişkenleri (Opsiyonel)

`.env.local` dosyasında aşağıdaki değişkenleri tanımlayabilirsiniz:

- `ADMIN_USERNAME` (varsayılan: `admin`)
- `ADMIN_PASSWORD` (varsayılan: `Sancak2026!`)
- `ADMIN_SESSION_SECRET`
