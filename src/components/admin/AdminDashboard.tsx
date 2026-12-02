"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ClipboardList,
  Settings,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  MessageCircle,
  Upload,
  CheckCircle2,
  ExternalLink,
  X,
  FolderTree,
  Save,
  Loader2,
} from "lucide-react";
import {
  Category,
  Database,
  Product,
  ProductSpec,
  RfqRequest,
  RfqStatus,
  SiteSettings,
  StockStatus,
} from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/business-hours";

interface AdminDashboardProps {
  initialData: Database;
}

type TabKey = "overview" | "products" | "rfq" | "settings";

const DEFAULT_IMAGE_PRESETS = [
  { label: "Kereste", url: "/images/products/kereste.jpg" },
  { label: "MDF & MDF-Lam", url: "/images/products/mdf.jpg" },
  { label: "Sunta & Suntalam", url: "/images/products/suntalam.jpg" },
  { label: "Kontrplak & Plywood", url: "/images/products/plywood.jpg" },
  { label: "OSB Levha", url: "/images/products/osb.jpg" },
  { label: "Lambri", url: "/images/products/lambri.jpg" },
  { label: "Decking", url: "/images/products/decking.jpg" },
  { label: "Kenar Bandı & Yardımcı", url: "/images/products/aksesuar.jpg" },
];

function normalizePhoneForWa(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.startsWith("90")) return digits;
  if (digits.startsWith("0")) return `90${digits.slice(1)}`;
  if (digits.length === 10) return `90${digits}`;
  return digits;
}

export function AdminDashboard({ initialData }: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("overview");

  const [products, setProducts] = useState<Product[]>(initialData.products);
  const [categories, setCategories] = useState<Category[]>(initialData.categories);
  const [rfqs, setRfqs] = useState<RfqRequest[]>(initialData.rfqRequests);
  const [settings, setSettings] = useState<SiteSettings>(initialData.settings);

  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  // Product modal state
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [savingProduct, setSavingProduct] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);

  // Category modal state
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);
  const [savingCategory, setSavingCategory] = useState(false);

  // Filter states
  const [productSearch, setProductSearch] = useState("");
  const [rfqFilter, setRfqFilter] = useState<"all" | RfqStatus>("all");

  // Settings save state
  const [savingSettings, setSavingSettings] = useState(false);

  const categoryMap = useMemo(() => {
    const m = new Map<string, Category>();
    categories.forEach((c) => m.set(c.id, c));
    return m;
  }, [categories]);

  const newRfqCount = rfqs.filter((r) => r.status === "Yeni").length;
  const inStockCount = products.filter((p) => p.stockStatus === "Stokta").length;

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLocaleLowerCase("tr-TR");
    if (!q) return products;
    return products.filter((p) => p.name.toLocaleLowerCase("tr-TR").includes(q));
  }, [products, productSearch]);

  const filteredRfqs = useMemo(() => {
    if (rfqFilter === "all") return rfqs;
    return rfqs.filter((r) => r.status === rfqFilter);
  }, [rfqs, rfqFilter]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
  };

  // --- Product Handlers ---
  const openNewProduct = () => {
    setEditingProduct({
      name: "",
      categoryId: categories[0]?.id ?? "",
      shortSummary: "",
      description: "",
      thickness: "",
      dimensions: "",
      usageArea: "",
      stockStatus: "Stokta",
      featured: false,
      image: categories[0]?.image ?? "/images/products/kereste.jpg",
      specs: [{ label: "Kalite", value: "1. Sınıf" }],
    });
  };

  const handleUploadImage = async (file: File) => {
    setUploadingImg(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Yükleme başarısız.");
      }
      setEditingProduct((prev) => (prev ? { ...prev, image: data.url } : prev));
      showToast("Görsel başarıyla yüklendi.");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Görsel yüklenemedi.");
    } finally {
      setUploadingImg(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct?.name || !editingProduct.categoryId) return;
    setSavingProduct(true);
    try {
      const isEdit = Boolean(editingProduct.id);
      const url = isEdit ? `/api/products/${editingProduct.id}` : "/api/products";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingProduct),
      });
      const data = (await res.json()) as { product?: Product; error?: string };
      if (!res.ok || !data.product) {
        throw new Error(data.error || "Ürün kaydedilemedi.");
      }

      setProducts((prev) => {
        const exists = prev.some((p) => p.id === data.product!.id);
        return exists
          ? prev.map((p) => (p.id === data.product!.id ? data.product! : p))
          : [data.product!, ...prev];
      });
      setEditingProduct(null);
      showToast(isEdit ? "Ürün güncellendi." : "Yeni ürün kataloğa eklendi.");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Hata oluştu.");
    } finally {
      setSavingProduct(false);
    }
  };

  const toggleProductStock = async (product: Product) => {
    const nextStatus: StockStatus = product.stockStatus === "Stokta" ? "Siparişle" : "Stokta";
    const res = await fetch(`/api/products/${product.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stockStatus: nextStatus }),
    });
    if (res.ok) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, stockStatus: nextStatus } : p))
      );
      showToast(`"${product.name}" durumu "${nextStatus}" yapıldı.`);
    }
  };

  const handleDeleteProduct = async (product: Product) => {
    if (!confirm(`"${product.name}" ürününü silmek istediğinize emin misiniz?`)) return;
    const res = await fetch(`/api/products/${product.id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
      showToast("Ürün silindi.");
    }
  };

  // --- Category Handlers ---
  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory?.name) return;
    setSavingCategory(true);
    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingCategory),
      });
      const data = (await res.json()) as { category?: Category; error?: string };
      if (!res.ok || !data.category) {
        throw new Error(data.error || "Kategori kaydedilemedi.");
      }
      setCategories((prev) => {
        const exists = prev.some((c) => c.id === data.category!.id);
        return exists
          ? prev.map((c) => (c.id === data.category!.id ? data.category! : c))
          : [...prev, data.category!];
      });
      setEditingCategory(null);
      showToast("Kategori kaydedildi.");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Hata oluştu.");
    } finally {
      setSavingCategory(false);
    }
  };

  const handleDeleteCategory = async (cat: Category) => {
    if (!confirm(`"${cat.name}" kategorisini silmek istediğinize emin misiniz?`)) return;
    const res = await fetch(`/api/categories/${cat.id}`, { method: "DELETE" });
    if (res.ok) {
      setCategories((prev) => prev.filter((c) => c.id !== cat.id));
      showToast("Kategori silindi.");
    }
  };

  // --- RFQ Handlers ---
  const handleUpdateRfqStatus = async (rfq: RfqRequest, status: RfqStatus) => {
    const res = await fetch(`/api/rfq/${rfq.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setRfqs((prev) => prev.map((r) => (r.id === rfq.id ? { ...r, status } : r)));
      showToast(`Talep durumu "${status}" olarak güncellendi.`);
    }
  };

  const handleDeleteRfq = async (rfq: RfqRequest) => {
    if (!confirm(`${rfq.fullName} talebini silmek istediğinize emin misiniz?`)) return;
    const res = await fetch(`/api/rfq/${rfq.id}`, { method: "DELETE" });
    if (res.ok) {
      setRfqs((prev) => prev.filter((r) => r.id !== rfq.id));
      showToast("Teklif talebi silindi.");
    }
  };

  // --- Settings Handler ---
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (!res.ok) throw new Error("Ayarlar kaydedilemedi.");
      showToast("Site ayarları ve içerikler güncellendi.");
      router.refresh();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Hata oluştu.");
    } finally {
      setSavingSettings(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F4EF] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Toast notification */}
        {toast && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-xl bg-[#1B4332] text-white px-5 py-3 shadow-xl border border-[#52B788]/40 text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#52B788]" />
            <span>{toast}</span>
          </div>
        )}

        {/* Top Admin Bar */}
        <div className="bg-[#1B4332] text-[#F7F4EF] rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shadow-md">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#95D5B2]">
              Sancak Orman Ürünleri • Yönetim Paneli
            </p>
            <h1 className="text-2xl font-extrabold mt-0.5">Katalog &amp; Teklif Yönetimi</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 px-4 py-2.5 text-xs font-semibold transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Siteyi Gör</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#8B5A2B] hover:bg-[#70461E] px-4 py-2.5 text-xs font-semibold transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Çıkış Yap</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-[#8B5A2B]/15 shadow-sm">
          {[
            { key: "overview", label: "Dashboard", icon: LayoutDashboard },
            { key: "products", label: `Ürün & Kategori (${products.length})`, icon: Package },
            {
              key: "rfq",
              label: `Teklif Talepleri (${newRfqCount > 0 ? `${newRfqCount} Yeni` : rfqs.length})`,
              icon: ClipboardList,
            },
            { key: "settings", label: "Site Ayarları & İçerik", icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key as TabKey)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#1B4332] text-white shadow-sm"
                    : "text-[#57534E] hover:bg-[#EFE9DF] hover:text-[#1E1B18]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl p-5 border border-[#8B5A2B]/15 shadow-sm">
                <p className="text-xs font-bold uppercase text-[#8B5A2B]">Toplam Ürün</p>
                <p className="text-3xl font-extrabold text-[#1B4332] mt-1">{products.length}</p>
                <p className="text-xs text-[#57534E] mt-1">{inStockCount} tanesi aktif stokta</p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-[#8B5A2B]/15 shadow-sm">
                <p className="text-xs font-bold uppercase text-[#8B5A2B]">Yeni Teklif Talebi</p>
                <p className="text-3xl font-extrabold text-[#2D6A4F] mt-1">{newRfqCount}</p>
                <p className="text-xs text-[#57534E] mt-1">Toplam {rfqs.length} talep kaydı</p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-[#8B5A2B]/15 shadow-sm">
                <p className="text-xs font-bold uppercase text-[#8B5A2B]">Ürün Kategorileri</p>
                <p className="text-3xl font-extrabold text-[#5C3A21] mt-1">{categories.length}</p>
                <p className="text-xs text-[#57534E] mt-1">Aktif katalog grubu</p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-[#8B5A2B]/15 shadow-sm flex flex-col justify-between">
                <p className="text-xs font-bold uppercase text-[#8B5A2B]">Hızlı İşlemler</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("products");
                      openNewProduct();
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#1B4332] text-white px-3 py-1.5 text-xs font-semibold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Yeni Ürün
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("rfq")}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#EFE9DF] text-[#5C3A21] px-3 py-1.5 text-xs font-semibold"
                  >
                    Taleplere Git
                  </button>
                </div>
              </div>
            </div>

            {/* Recent RFQs */}
            <div className="bg-white rounded-2xl border border-[#8B5A2B]/15 shadow-sm overflow-hidden">
              <div className="px-6 py-4 bg-[#EFE9DF]/70 border-b border-[#8B5A2B]/15 flex items-center justify-between">
                <h2 className="font-bold text-[#5C3A21]">Son Gelen Teklif Talepleri</h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("rfq")}
                  className="text-xs font-bold text-[#2D6A4F] hover:underline"
                >
                  Tümünü Yönet →
                </button>
              </div>
              <div className="divide-y divide-[#EFE9DF]">
                {rfqs.slice(0, 5).map((rfq) => (
                  <div
                    key={rfq.id}
                    className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#1E1B18] text-sm">{rfq.fullName}</span>
                        {rfq.companyName && (
                          <span className="text-xs text-[#57534E]">({rfq.companyName})</span>
                        )}
                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                            rfq.status === "Yeni"
                              ? "bg-[#52B788]/25 text-[#1B4332]"
                              : rfq.status === "İncelendi"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {rfq.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#57534E] line-clamp-1">{rfq.details}</p>
                    </div>
                    <div className="text-xs text-[#57534E] shrink-0">
                      {rfq.district} • {rfq.phone}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS & CATEGORIES */}
        {activeTab === "products" && (
          <div className="space-y-6">
            {/* Products Panel */}
            <div className="bg-white rounded-2xl border border-[#8B5A2B]/15 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-[#EFE9DF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3 flex-1">
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Ürün ara..."
                    className="w-full sm:max-w-xs rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/40"
                  />
                </div>
                <button
                  type="button"
                  onClick={openNewProduct}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white px-4 py-2.5 text-xs font-bold transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Yeni Ürün Ekle</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#EFE9DF]/70 text-xs uppercase text-[#5C3A21]">
                    <tr>
                      <th className="px-5 py-3.5">Ürün</th>
                      <th className="px-5 py-3.5">Kategori</th>
                      <th className="px-5 py-3.5">Kalınlık / Ebat</th>
                      <th className="px-5 py-3.5">Stok Durumu</th>
                      <th className="px-5 py-3.5 text-right">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE9DF]">
                    {filteredProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-[#F7F4EF]/60">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-12 h-9 rounded-lg object-cover bg-[#EFE9DF] shrink-0"
                            />
                            <div>
                              <p className="font-bold text-[#1E1B18]">{product.name}</p>
                              <p className="text-xs text-[#57534E] line-clamp-1 max-w-xs">
                                {product.shortSummary}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-xs font-medium text-[#5C3A21]">
                          {categoryMap.get(product.categoryId)?.shortName ?? "-"}
                        </td>
                        <td className="px-5 py-3.5 text-xs text-[#57534E]">
                          <div>{product.thickness}</div>
                          <div className="text-[11px] opacity-80">{product.dimensions}</div>
                        </td>
                        <td className="px-5 py-3.5">
                          <button
                            type="button"
                            onClick={() => toggleProductStock(product)}
                            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                              product.stockStatus === "Stokta"
                                ? "bg-[#52B788]/25 text-[#1B4332] hover:bg-[#52B788]/40"
                                : "bg-[#8B5A2B]/20 text-[#5C3A21] hover:bg-[#8B5A2B]/30"
                            }`}
                            title="Durumu değiştirmek için tıklayın"
                          >
                            {product.stockStatus}
                          </button>
                        </td>
                        <td className="px-5 py-3.5 text-right space-x-1.5 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setEditingProduct(structuredClone(product))}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#8B5A2B]/25 bg-white hover:bg-[#EFE9DF] text-[#5C3A21] px-2.5 py-1.5 text-xs font-semibold"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>Düzenle</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(product)}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 px-2.5 py-1.5 text-xs font-semibold"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Categories Management */}
            <div className="bg-white rounded-2xl border border-[#8B5A2B]/15 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-[#EFE9DF] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FolderTree className="w-5 h-5 text-[#8B5A2B]" />
                  <h2 className="font-bold text-[#5C3A21]">Kategoriler ({categories.length})</h2>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setEditingCategory({
                      name: "",
                      shortName: "",
                      description: "",
                      image: "/images/products/kereste.jpg",
                      order: categories.length + 1,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#5C3A21] hover:bg-[#462A16] text-white px-3.5 py-2 text-xs font-bold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Yeni Kategori</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="rounded-xl border border-[#8B5A2B]/15 bg-[#F7F4EF]/50 p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-bold text-[#8B5A2B]">Sıra #{cat.order}</p>
                      <h3 className="font-bold text-sm text-[#1E1B18] mt-0.5">{cat.name}</h3>
                      <p className="text-xs text-[#57534E] mt-1 line-clamp-2">{cat.description}</p>
                    </div>
                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#EFE9DF]">
                      <button
                        type="button"
                        onClick={() => setEditingCategory(structuredClone(cat))}
                        className="text-xs font-semibold text-[#1B4332] hover:underline"
                      >
                        Düzenle
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(cat)}
                        className="text-xs font-semibold text-red-600 hover:underline"
                      >
                        Sil
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: RFQ MANAGEMENT */}
        {activeTab === "rfq" && (
          <div className="bg-white rounded-2xl border border-[#8B5A2B]/15 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-[#EFE9DF] flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-bold text-[#5C3A21]">Gelen Teklif Talepleri (RFQ)</h2>
              <div className="flex flex-wrap gap-2">
                {(["all", "Yeni", "İncelendi", "Teklif Verildi"] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setRfqFilter(status)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      rfqFilter === status
                        ? "bg-[#1B4332] text-white"
                        : "bg-[#EFE9DF] text-[#5C3A21]"
                    }`}
                  >
                    {status === "all" ? "Tümü" : status}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-[#EFE9DF]">
              {filteredRfqs.length === 0 ? (
                <div className="p-10 text-center text-sm text-[#57534E]">
                  Seçili filtreye uygun teklif talebi bulunmuyor.
                </div>
              ) : (
                filteredRfqs.map((rfq) => {
                  const customerWa = buildWhatsAppUrl(
                    normalizePhoneForWa(rfq.phone),
                    `Merhaba ${rfq.fullName}, Sancak Orman Ürünleri'ne ilettiğiniz "${rfq.categories.join(
                      ", "
                    )}" teklif talebiniz hakkında dönüş yapıyoruz.`
                  );
                  return (
                    <div key={rfq.id} className="p-5 sm:p-6 space-y-3">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-bold text-base text-[#1E1B18]">{rfq.fullName}</h3>
                            {rfq.companyName && (
                              <span className="text-xs font-medium bg-[#EFE9DF] text-[#5C3A21] px-2 py-0.5 rounded">
                                {rfq.companyName}
                              </span>
                            )}
                            <span className="text-xs text-[#57534E]">
                              • {new Date(rfq.createdAt).toLocaleString("tr-TR")}
                            </span>
                          </div>
                          <p className="text-xs text-[#57534E] mt-1">
                            <strong>Telefon:</strong> {rfq.phone} • <strong>Teslimat:</strong>{" "}
                            {rfq.district}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            value={rfq.status}
                            onChange={(e) =>
                              handleUpdateRfqStatus(rfq, e.target.value as RfqStatus)
                            }
                            className="rounded-xl border border-[#8B5A2B]/25 bg-[#F7F4EF] px-3 py-1.5 text-xs font-bold text-[#1B4332]"
                          >
                            <option value="Yeni">Yeni</option>
                            <option value="İncelendi">İncelendi</option>
                            <option value="Teklif Verildi">Teklif Verildi</option>
                          </select>

                          <a
                            href={customerWa}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] hover:bg-[#1EB958] text-white px-3.5 py-1.5 text-xs font-bold transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp&apos;tan Dönüş Yap</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => handleDeleteRfq(rfq)}
                            className="rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 p-1.5"
                            title="Talebi Sil"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="bg-[#F7F4EF] rounded-xl p-3.5 text-sm text-[#1E1B18] space-y-1.5">
                        <div className="flex flex-wrap gap-1.5">
                          {rfq.categories.map((cat) => (
                            <span
                              key={cat}
                              className="text-[11px] font-semibold bg-white border border-[#8B5A2B]/15 text-[#5C3A21] px-2 py-0.5 rounded-md"
                            >
                              {cat}
                            </span>
                          ))}
                        </div>
                        <p className="leading-relaxed">{rfq.details}</p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* TAB 4: SITE SETTINGS */}
        {activeTab === "settings" && (
          <form onSubmit={handleSaveSettings} className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-[#8B5A2B]/15 shadow-sm space-y-5">
              <h2 className="text-lg font-bold text-[#5C3A21] border-b border-[#EFE9DF] pb-3">
                Kurumsal İletişim &amp; Duyuru Bandı
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">Firma Adı</label>
                  <input
                    type="text"
                    value={settings.companyName}
                    onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
                    className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">
                    Görünen Telefon
                  </label>
                  <input
                    type="text"
                    value={settings.phoneDisplay}
                    onChange={(e) => setSettings({ ...settings, phoneDisplay: e.target.value })}
                    className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">
                    WhatsApp Numarası (905XXXXXXXXX)
                  </label>
                  <input
                    type="text"
                    value={settings.whatsappNumber}
                    onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                    className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">
                    Kısa Konum (Top Bar)
                  </label>
                  <input
                    type="text"
                    value={settings.districtCity}
                    onChange={(e) => setSettings({ ...settings, districtCity: e.target.value })}
                    className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">Açık Adres</label>
                  <input
                    type="text"
                    value={settings.address}
                    onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                    className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4332]">
                  <input
                    type="checkbox"
                    checked={settings.announcementActive}
                    onChange={(e) =>
                      setSettings({ ...settings, announcementActive: e.target.checked })
                    }
                    className="rounded"
                  />
                  <span>Üst Duyuru Bandını Göster</span>
                </label>
                <input
                  type="text"
                  value={settings.announcementText}
                  onChange={(e) => setSettings({ ...settings, announcementText: e.target.value })}
                  className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#8B5A2B]/15 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-[#5C3A21] border-b border-[#EFE9DF] pb-3">
                Hero &amp; Hakkımızda Metinleri
              </h2>
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">
                    Hero Ana Başlık
                  </label>
                  <input
                    type="text"
                    value={settings.heroTitle}
                    onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })}
                    className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">
                    Hero Alt Açıklama
                  </label>
                  <textarea
                    rows={2}
                    value={settings.heroSubtitle}
                    onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })}
                    className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">
                    Hakkımızda Başlık
                  </label>
                  <input
                    type="text"
                    value={settings.aboutTitle}
                    onChange={(e) => setSettings({ ...settings, aboutTitle: e.target.value })}
                    className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">
                    Hakkımızda Birinci Paragraf
                  </label>
                  <textarea
                    rows={3}
                    value={settings.aboutText}
                    onChange={(e) => setSettings({ ...settings, aboutText: e.target.value })}
                    className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">
                    Hakkımızda İkinci Paragraf
                  </label>
                  <textarea
                    rows={3}
                    value={settings.aboutSecondaryText}
                    onChange={(e) =>
                      setSettings({ ...settings, aboutSecondaryText: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#8B5A2B]/20 bg-[#F7F4EF]/60 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Stats Editor */}
            <div className="bg-white rounded-2xl p-6 border border-[#8B5A2B]/15 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-[#5C3A21] border-b border-[#EFE9DF] pb-3">
                İstatistik Sayaçları
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {settings.stats.map((stat, idx) => (
                  <div key={stat.id} className="p-3 rounded-xl bg-[#F7F4EF] space-y-2">
                    <input
                      type="text"
                      value={stat.value}
                      onChange={(e) => {
                        const next = [...settings.stats];
                        next[idx] = { ...stat, value: e.target.value };
                        setSettings({ ...settings, stats: next });
                      }}
                      placeholder="Değer (örn: 450)"
                      className="w-full rounded-lg border border-[#8B5A2B]/20 bg-white px-2.5 py-1.5 text-sm font-bold"
                    />
                    <input
                      type="text"
                      value={stat.suffix ?? ""}
                      onChange={(e) => {
                        const next = [...settings.stats];
                        next[idx] = { ...stat, suffix: e.target.value };
                        setSettings({ ...settings, stats: next });
                      }}
                      placeholder="Ek (örn: +)"
                      className="w-full rounded-lg border border-[#8B5A2B]/20 bg-white px-2.5 py-1.5 text-xs"
                    />
                    <input
                      type="text"
                      value={stat.label}
                      onChange={(e) => {
                        const next = [...settings.stats];
                        next[idx] = { ...stat, label: e.target.value };
                        setSettings({ ...settings, stats: next });
                      }}
                      placeholder="Etiket"
                      className="w-full rounded-lg border border-[#8B5A2B]/20 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Working Hours Editor */}
            <div className="bg-white rounded-2xl p-6 border border-[#8B5A2B]/15 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-[#5C3A21] border-b border-[#EFE9DF] pb-3">
                Çalışma Saatleri
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {settings.workingHours.map((item, idx) => (
                  <div
                    key={item.day}
                    className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-[#F7F4EF] text-sm"
                  >
                    <span className="font-bold text-[#1E1B18] w-24">{item.day}</span>
                    <label className="inline-flex items-center gap-1.5 text-xs">
                      <input
                        type="checkbox"
                        checked={item.isClosed}
                        onChange={(e) => {
                          const next = [...settings.workingHours];
                          next[idx] = {
                            ...item,
                            isClosed: e.target.checked,
                            hours: e.target.checked
                              ? "Kapalı"
                              : `${item.open || "08:00"} - ${item.close || "18:00"}`,
                          };
                          setSettings({ ...settings, workingHours: next });
                        }}
                      />
                      Kapalı
                    </label>
                    {!item.isClosed && (
                      <div className="flex items-center gap-1.5 text-xs">
                        <input
                          type="text"
                          value={item.open ?? "08:00"}
                          onChange={(e) => {
                            const next = [...settings.workingHours];
                            const open = e.target.value;
                            next[idx] = {
                              ...item,
                              open,
                              hours: `${open} - ${item.close || "18:00"}`,
                            };
                            setSettings({ ...settings, workingHours: next });
                          }}
                          className="w-16 rounded border border-[#8B5A2B]/25 bg-white px-2 py-1 text-center"
                        />
                        <span>-</span>
                        <input
                          type="text"
                          value={item.close ?? "18:00"}
                          onChange={(e) => {
                            const next = [...settings.workingHours];
                            const close = e.target.value;
                            next[idx] = {
                              ...item,
                              close,
                              hours: `${item.open || "08:00"} - ${close}`,
                            };
                            setSettings({ ...settings, workingHours: next });
                          }}
                          className="w-16 rounded border border-[#8B5A2B]/25 bg-white px-2 py-1 text-center"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={savingSettings}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white px-6 py-3.5 text-sm font-bold shadow-sm transition-colors"
              >
                {savingSettings ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                <span>Tüm Site Ayarlarını Kaydet</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* PRODUCT ADD/EDIT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-6 py-4 bg-[#1B4332] text-white flex items-center justify-between">
              <h3 className="font-bold text-lg">
                {editingProduct.id ? "Ürünü Düzenle" : "Yeni Ürün Ekle"}
              </h3>
              <button type="button" onClick={() => setEditingProduct(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 overflow-y-auto space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">Ürün Adı *</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.name ?? ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    className="w-full rounded-xl border border-[#8B5A2B]/25 px-3 py-2"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">Kategori *</label>
                  <select
                    value={editingProduct.categoryId ?? ""}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, categoryId: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#8B5A2B]/25 px-3 py-2"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">Kalınlık</label>
                  <input
                    type="text"
                    value={editingProduct.thickness ?? ""}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, thickness: e.target.value })
                    }
                    placeholder="Örn: 18 mm / 21 mm"
                    className="w-full rounded-xl border border-[#8B5A2B]/25 px-3 py-2"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">Ebat</label>
                  <input
                    type="text"
                    value={editingProduct.dimensions ?? ""}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, dimensions: e.target.value })
                    }
                    placeholder="Örn: 210 x 280 cm"
                    className="w-full rounded-xl border border-[#8B5A2B]/25 px-3 py-2"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">
                    Kullanım Alanı
                  </label>
                  <input
                    type="text"
                    value={editingProduct.usageArea ?? ""}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, usageArea: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#8B5A2B]/25 px-3 py-2"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">Stok Durumu</label>
                  <select
                    value={editingProduct.stockStatus ?? "Stokta"}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        stockStatus: e.target.value as StockStatus,
                      })
                    }
                    className="w-full rounded-xl border border-[#8B5A2B]/25 px-3 py-2"
                  >
                    <option value="Stokta">Stokta</option>
                    <option value="Siparişle">Siparişle</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase text-[#5C3A21]">Kısa Özet</label>
                <input
                  type="text"
                  value={editingProduct.shortSummary ?? ""}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, shortSummary: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#8B5A2B]/25 px-3 py-2"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase text-[#5C3A21]">Detaylı Açıklama</label>
                <textarea
                  rows={3}
                  value={editingProduct.description ?? ""}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#8B5A2B]/25 px-3 py-2"
                />
              </div>

              {/* Image Upload or Preset */}
              <div className="space-y-2 p-3.5 rounded-xl bg-[#F7F4EF]">
                <label className="block text-xs font-bold uppercase text-[#5C3A21]">
                  Ürün Görseli (Dosya Yükle veya Hazır Seç)
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 cursor-pointer rounded-xl bg-[#2D6A4F] text-white px-3.5 py-2 text-xs font-semibold">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingImg ? "Yükleniyor..." : "Görsel Yükle"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleUploadImage(f);
                      }}
                    />
                  </label>
                  <select
                    value={editingProduct.image ?? ""}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, image: e.target.value })
                    }
                    className="rounded-xl border border-[#8B5A2B]/20 bg-white px-3 py-2 text-xs"
                  >
                    {DEFAULT_IMAGE_PRESETS.map((preset) => (
                      <option key={preset.url} value={preset.url}>
                        Hazır Görsel: {preset.label}
                      </option>
                    ))}
                    {editingProduct.image &&
                      !DEFAULT_IMAGE_PRESETS.some((p) => p.url === editingProduct.image) && (
                        <option value={editingProduct.image}>
                          Yüklenen Görsel: {editingProduct.image}
                        </option>
                      )}
                  </select>
                </div>
              </div>

              {/* Specs Editor */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase text-[#5C3A21]">
                    Teknik Özellik Satırları
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const nextSpecs: ProductSpec[] = [
                        ...(editingProduct.specs ?? []),
                        { label: "", value: "" },
                      ];
                      setEditingProduct({ ...editingProduct, specs: nextSpecs });
                    }}
                    className="text-xs font-bold text-[#2D6A4F] hover:underline"
                  >
                    + Özellik Ekle
                  </button>
                </div>
                {(editingProduct.specs ?? []).map((spec, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      value={spec.label}
                      placeholder="Özellik Adı"
                      onChange={(e) => {
                        const next = [...(editingProduct.specs ?? [])];
                        next[idx] = { ...spec, label: e.target.value };
                        setEditingProduct({ ...editingProduct, specs: next });
                      }}
                      className="flex-1 rounded-lg border border-[#8B5A2B]/20 px-2.5 py-1.5 text-xs"
                    />
                    <input
                      type="text"
                      value={spec.value}
                      placeholder="Değer"
                      onChange={(e) => {
                        const next = [...(editingProduct.specs ?? [])];
                        next[idx] = { ...spec, value: e.target.value };
                        setEditingProduct({ ...editingProduct, specs: next });
                      }}
                      className="flex-1 rounded-lg border border-[#8B5A2B]/20 px-2.5 py-1.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = (editingProduct.specs ?? []).filter((_, i) => i !== idx);
                        setEditingProduct({ ...editingProduct, specs: next });
                      }}
                      className="text-red-600 px-2 text-xs font-bold"
                    >
                      Sil
                    </button>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#EFE9DF] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="rounded-xl border border-[#8B5A2B]/25 px-4 py-2.5 text-xs font-semibold text-[#5C3A21]"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  disabled={savingProduct}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white px-5 py-2.5 text-xs font-bold"
                >
                  {savingProduct && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Ürünü Kaydet</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CATEGORY ADD/EDIT MODAL */}
      {editingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 bg-[#5C3A21] text-white flex items-center justify-between">
              <h3 className="font-bold">
                {editingCategory.id ? "Kategoriyi Düzenle" : "Yeni Kategori"}
              </h3>
              <button type="button" onClick={() => setEditingCategory(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="p-6 space-y-4 text-sm">
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase text-[#5C3A21]">Kategori Adı *</label>
                <input
                  type="text"
                  required
                  value={editingCategory.name ?? ""}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#8B5A2B]/25 px-3 py-2"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase text-[#5C3A21]">Kısa Etiket</label>
                <input
                  type="text"
                  value={editingCategory.shortName ?? ""}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, shortName: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#8B5A2B]/25 px-3 py-2"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase text-[#5C3A21]">Açıklama</label>
                <textarea
                  rows={2}
                  value={editingCategory.description ?? ""}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#8B5A2B]/25 px-3 py-2"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase text-[#5C3A21]">Görsel</label>
                <select
                  value={editingCategory.image ?? "/images/products/kereste.jpg"}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, image: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#8B5A2B]/25 px-3 py-2 text-xs"
                >
                  {DEFAULT_IMAGE_PRESETS.map((preset) => (
                    <option key={preset.url} value={preset.url}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingCategory(null)}
                  className="rounded-xl border border-[#8B5A2B]/25 px-4 py-2 text-xs font-semibold"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  disabled={savingCategory}
                  className="rounded-xl bg-[#1B4332] text-white px-5 py-2 text-xs font-bold"
                >
                  Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
