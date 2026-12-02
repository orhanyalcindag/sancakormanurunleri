import React from "react";
import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/auth";
import { getDatabase } from "@/lib/store";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Yönetim Paneli",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return <AdminLogin />;
  }

  const db = getDatabase();
  return <AdminDashboard initialData={db} />;
}
