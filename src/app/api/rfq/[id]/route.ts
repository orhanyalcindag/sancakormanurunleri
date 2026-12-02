import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteRfqRequest, updateRfqStatus } from "@/lib/store";
import { RfqStatus } from "@/lib/types";

const ALLOWED_STATUSES: RfqStatus[] = ["Yeni", "İncelendi", "Teklif Verildi"];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }
  try {
    const { id } = await context.params;
    const body = (await request.json()) as { status?: RfqStatus; notes?: string };
    if (!body.status || !ALLOWED_STATUSES.includes(body.status)) {
      return NextResponse.json({ error: "Geçersiz durum." }, { status: 400 });
    }
    const updated = updateRfqStatus(id, body.status, body.notes);
    if (!updated) {
      return NextResponse.json({ error: "Talep bulunamadı." }, { status: 404 });
    }
    return NextResponse.json({ request: updated });
  } catch {
    return NextResponse.json({ error: "Talep güncellenemedi." }, { status: 400 });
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
  const ok = deleteRfqRequest(id);
  if (!ok) {
    return NextResponse.json({ error: "Talep bulunamadı." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
