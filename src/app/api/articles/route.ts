import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET: Fetch all articles (with optional category filter)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

    const articles = await prisma.article.findMany({
      where: category && category !== "Semua" ? { category } : undefined,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, data: articles });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data artikel" },
      { status: 500 }
    );
  }
}

// POST: Create a new article
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, excerpt, content, category, featured, readTime, color } = body;

    if (!title || !excerpt || !category) {
      return NextResponse.json(
        { success: false, error: "title, excerpt, dan category wajib diisi" },
        { status: 400 }
      );
    }

    const article = await prisma.article.create({
      data: {
        title,
        excerpt,
        content: content || null,
        category,
        featured: featured || false,
        readTime: readTime || "3 menit",
        color: color || "#5A9987",
      },
    });

    return NextResponse.json({ success: true, data: article }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Gagal membuat artikel" },
      { status: 500 }
    );
  }
}
