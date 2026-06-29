import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET: Dashboard stats
export async function GET() {
  try {
    // Total limbah terkumpul (sum of weightKg)
    const totalWeight = await prisma.wasteDeposit.aggregate({
      _sum: { weightKg: true },
    });

    // Total kontributor aktif
    const totalUsers = await prisma.user.count();

    // Total setoran
    const totalDeposits = await prisma.wasteDeposit.count();

    // Total verified deposits
    const verifiedDeposits = await prisma.wasteDeposit.count({
      where: { status: "verified" },
    });

    // Total green points distributed
    const totalPoints = await prisma.wasteDeposit.aggregate({
      _sum: { pointsEarned: true },
    });

    // Recycling rate
    const recycleRate =
      totalDeposits > 0
        ? Math.round((verifiedDeposits / totalDeposits) * 100)
        : 0;

    // Recent deposits
    const recentDeposits = await prisma.wasteDeposit.findMany({
      include: { user: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
      take: 5,
    });

    return NextResponse.json({
      success: true,
      data: {
        totalWeightKg: totalWeight._sum.weightKg || 0,
        totalUsers,
        totalDeposits,
        recycleRate,
        totalPoints: totalPoints._sum.pointsEarned || 0,
        recentDeposits,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data dashboard" },
      { status: 500 }
    );
  }
}
