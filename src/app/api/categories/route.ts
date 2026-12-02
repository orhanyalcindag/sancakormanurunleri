import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getCategories, slugifyTr, upsertCategory } from "@/lib/store";
import { Category } from "@/lib/types";

export async function GET() {
  return NextResponse.json({ categories: getCategories() });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Partial<Category>;
    if (!body.name) {
      return NextResponse.json({ error: "Kategori adı zorunludur." }, { status: 400 });
    }
    const existingList = getCategories();
    const id = body.id?.trim() || `cat-${Date.now()}`;
    const category: Category = {
      id,
      slug: body.slug?.trim() || slugifyTr(body.name) || id,
      name: body.name.trim(),
      shortName: body.shortName?.trim() || body.name.trim(),
      description: body.description?.trim() || "",
      image: body.image?.trim() || "/images/products/kereste.jpg",
      order: typeof body.order === "number" ? body.order : existingList.length + 1,
    };
    const saved = upsertCategory(category);
    return NextResponse.json({ category: saved }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Kategori kaydedilemedi." }, { status: 400 });
  }
}
