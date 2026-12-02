import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteProduct, getProducts, slugifyTr, upsertProduct } from "@/lib/store";
import { Product } from "@/lib/types";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }
  try {
    const { id } = await context.params;
    const existing = getProducts().find((p) => p.id === id);
    if (!existing) {
      return NextResponse.json({ error: "Ürün bulunamadı." }, { status: 404 });
    }
    const body = (await request.json()) as Partial<Product>;
    const updated: Product = {
      ...existing,
      ...body,
      id: existing.id,
      slug: body.slug?.trim() || (body.name ? slugifyTr(body.name) : existing.slug),
      specs: Array.isArray(body.specs)
        ? body.specs.filter((s) => s.label && s.value)
        : existing.specs,
    };
    const saved = upsertProduct(updated);
    return NextResponse.json({ product: saved });
  } catch {
    return NextResponse.json({ error: "Ürün güncellenemedi." }, { status: 400 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }
  const { id } = await context.params;
  const removed = deleteProduct(id);
  if (!removed) {
    return NextResponse.json({ error: "Ürün bulunamadı." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
