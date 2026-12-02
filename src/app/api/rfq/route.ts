import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { createRfqRequest, getRfqRequests } from "@/lib/store";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }
  return NextResponse.json({ requests: getRfqRequests() });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      fullName?: string;
      companyName?: string;
      phone?: string;
      categories?: string[];
      details?: string;
      district?: string;
    };

    if (!body.fullName?.trim() || !body.phone?.trim() || !body.details?.trim()) {
      return NextResponse.json(
        { error: "Ad Soyad, telefon numarası ve talep detayı alanları zorunludur." },
        { status: 400 }
      );
    }

    const created = createRfqRequest({
      fullName: body.fullName.trim(),
      companyName: body.companyName?.trim() || "",
      phone: body.phone.trim(),
      categories: Array.isArray(body.categories) && body.categories.length > 0
        ? body.categories
        : ["Genel Ürün Talebi"],
      details: body.details.trim(),
      district: body.district?.trim() || "Bayrampaşa",
    });

    return NextResponse.json({ request: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Teklif talebi kaydedilemedi." }, { status: 400 });
  }
}
