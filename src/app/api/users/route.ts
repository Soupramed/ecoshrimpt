import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET: Fetch all users
export async function GET() {
  try {
    const users = await prisma.user.findMany({
      include: {
        _count: { select: { deposits: true } },
      },
      orderBy: { greenPoints: "desc" },
    });

    return NextResponse.json({ success: true, data: users });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data pengguna" },
      { status: 500 }
    );
  }
}

// POST: Create a new user
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, location } = body;

    if (!name || !email) {
      return NextResponse.json(
        { success: false, error: "name dan email wajib diisi" },
        { status: 400 }
      );
    }

    // Check for existing email
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { success: false, error: "Email sudah terdaftar" },
        { status: 409 }
      );
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
        phone: phone || null,
        location: location || "Banda Aceh",
      },
    });

    return NextResponse.json({ success: true, data: user }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Gagal membuat pengguna" },
      { status: 500 }
    );
  }
}
