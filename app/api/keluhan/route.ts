import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Body tidak valid." },
      { status: 400 },
    );
  }

  const { nama, email, kategori, subjek, deskripsi } = body;

  if (!nama || !email || !kategori || !subjek || !deskripsi) {
    return NextResponse.json(
      { ok: false, message: "Field wajib belum lengkap." },
      { status: 400 },
    );
  }

  // TODO: integrasikan dengan email / WhatsApp / database di sini.
  console.log("Keluhan baru:", body);

  return NextResponse.json({ ok: true });
}
