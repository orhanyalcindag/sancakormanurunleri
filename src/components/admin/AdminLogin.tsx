"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, User, ArrowLeft, Loader2, AlertCircle } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Giriş başarısız.");
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-white rounded-2xl border border-[#8B5A2B]/20 shadow-xl overflow-hidden">
        <div className="bg-[#1B4332] px-6 py-7 text-center space-y-3 relative overflow-hidden">
          <div className="absolute inset-0 wood-grain-overlay pointer-events-none" />
          <div className="relative flex justify-center">
            <BrandLogo variant="light" />
          </div>
          <p className="relative text-xs font-semibold uppercase tracking-widest text-[#95D5B2]">
            Yönetim Paneli Girişi
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
          {error && (
            <div className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 p-3 text-xs font-medium text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wide text-[#5C3A21]">
              Kullanıcı Adı
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#8B5A2B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full rounded-xl border border-[#8B5A2B]/25 bg-[#F7F4EF]/60 pl-10 pr-4 py-3 text-sm text-[#1E1B18] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/40"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wide text-[#5C3A21]">
              Şifre
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#8B5A2B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#8B5A2B]/25 bg-[#F7F4EF]/60 pl-10 pr-4 py-3 text-sm text-[#1E1B18] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/40"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] disabled:opacity-60 text-white py-3.5 text-sm font-bold shadow-sm transition-colors"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{loading ? "Doğrulanıyor..." : "Giriş Yap"}</span>
          </button>

          <div className="pt-2 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] hover:text-[#1B4332]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Web Sitesine Dön</span>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
