import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSettings, updateSettings } from "@/lib/store";
import { SiteSettings } from "@/lib/types";

export async function GET() {
  return NextResponse.json({ settings: getSettings() });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Partial<SiteSettings>;
    const saved = updateSettings(body);
    return NextResponse.json({ settings: saved });
  } catch {
    return NextResponse.json({ error: "Ayarlar kaydedilemedi." }, { status: 400 });
  }
}
