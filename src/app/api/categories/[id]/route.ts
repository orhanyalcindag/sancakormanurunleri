import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteCategory } from "@/lib/store";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }
  const { id } = await context.params;
  const ok = deleteCategory(id);
  if (!ok) {
    return NextResponse.json({ error: "Kategori bulunamadı." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
