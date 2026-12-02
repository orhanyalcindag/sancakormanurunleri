import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getCategories, getProducts, slugifyTr, upsertProduct } from "@/lib/store";
import { Product } from "@/lib/types";

export async function GET() {
  return NextResponse.json({
    products: getProducts(),
    categories: getCategories(),
  });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Partial<Product>;
    if (!body.name || !body.categoryId) {
      return NextResponse.json(
        { error: "Ürün adı ve kategori zorunludur." },
        { status: 400 }
      );
    }

    const id = body.id?.trim() || `prod-${Date.now()}`;
    const slug = body.slug?.trim() || slugifyTr(body.name) || id;

    const product: Product = {
      id,
      slug,
      name: body.name.trim(),
      categoryId: body.categoryId,
      shortSummary: body.shortSummary?.trim() || "",
      description: body.description?.trim() || body.shortSummary?.trim() || "",
      thickness: body.thickness?.trim() || "Standart",
      dimensions: body.dimensions?.trim() || "Standart",
      usageArea: body.usageArea?.trim() || "Genel Kullanım",
      stockStatus: body.stockStatus === "Siparişle" ? "Siparişle" : "Stokta",
      featured: Boolean(body.featured),
      image: body.image?.trim() || "/images/products/kereste.jpg",
      specs: Array.isArray(body.specs) ? body.specs.filter((s) => s.label && s.value) : [],
      createdAt: body.createdAt || new Date().toISOString(),
    };

    const saved = upsertProduct(product);
    return NextResponse.json({ product: saved }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Ürün kaydedilemedi." }, { status: 400 });
  }
}
