import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET: Fetch all deposits (with optional user filter)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    const deposits = await prisma.wasteDeposit.findMany({
      where: userId ? { userId: parseInt(userId) } : undefined,
      include: { user: { select: { name: true, email: true } } },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, data: deposits });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data setoran" },
      { status: 500 }
    );
  }
}

// POST: Create a new waste deposit
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, wasteType, weightKg, latitude, longitude, notes } = body;

    // Validasi
    if (!userId || !wasteType || !weightKg) {
      return NextResponse.json(
        { success: false, error: "userId, wasteType, dan weightKg wajib diisi" },
        { status: 400 }
      );
    }

    // Hitung poin berdasarkan jenis limbah
    const pointsMap: Record<string, number> = {
      kulit: 100,
      kepala: 80,
      ekor: 60,
      campuran: 70,
    };
    const pointsPerKg = pointsMap[wasteType] || 70;
    const pointsEarned = Math.round(weightKg * pointsPerKg);

    // Buat deposit
    const deposit = await prisma.wasteDeposit.create({
      data: {
        userId: parseInt(userId),
        wasteType,
        weightKg: parseFloat(weightKg),
        pointsEarned,
        latitude: latitude ? parseFloat(latitude) : null,
        longitude: longitude ? parseFloat(longitude) : null,
        notes: notes || null,
        status: "pending",
      },
    });

    // Update user green points
    await prisma.user.update({
      where: { id: parseInt(userId) },
      data: { greenPoints: { increment: pointsEarned } },
    });

    return NextResponse.json({ success: true, data: deposit }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Gagal membuat setoran" },
      { status: 500 }
    );
  }
}
