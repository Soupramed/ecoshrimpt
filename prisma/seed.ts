const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database EcoShrimp...\n");

  // ====== Create Users ======
  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: "ahmad@ecoshrimp.id" },
      update: {},
      create: {
        name: "Ahmad Hanif",
        email: "ahmad@ecoshrimp.id",
        phone: "08123456789",
        location: "Banda Aceh",
        greenPoints: 1564,
        role: "user",
      },
    }),
    prisma.user.upsert({
      where: { email: "siti@ecoshrimp.id" },
      update: {},
      create: {
        name: "Siti Rahma",
        email: "siti@ecoshrimp.id",
        phone: "08234567890",
        location: "Banda Aceh",
        greenPoints: 890,
        role: "user",
      },
    }),
    prisma.user.upsert({
      where: { email: "budi@ecoshrimp.id" },
      update: {},
      create: {
        name: "Budi Santoso",
        email: "budi@ecoshrimp.id",
        phone: "08345678901",
        location: "Banda Aceh",
        greenPoints: 2150,
        role: "user",
      },
    }),
    prisma.user.upsert({
      where: { email: "admin@ecoshrimp.id" },
      update: {},
      create: {
        name: "Admin EcoShrimp",
        email: "admin@ecoshrimp.id",
        phone: "08100000000",
        location: "Banda Aceh",
        greenPoints: 0,
        role: "admin",
      },
    }),
    prisma.user.upsert({
      where: { email: "dewi@ecoshrimp.id" },
      update: {},
      create: {
        name: "Dewi Lestari",
        email: "dewi@ecoshrimp.id",
        phone: "08456789012",
        location: "Banda Aceh",
        greenPoints: 650,
        role: "user",
      },
    }),
  ]);

  console.log(`✅ ${users.length} users created`);

  // ====== Create Waste Deposits ======
  const deposits = await Promise.all([
    prisma.wasteDeposit.create({
      data: {
        userId: users[0].id,
        wasteType: "kulit",
        weightKg: 5.2,
        pointsEarned: 520,
        latitude: 5.5483,
        longitude: 95.3238,
        notes: "Limbah udang windu dari pasar Peunayong",
        status: "verified",
      },
    }),
    prisma.wasteDeposit.create({
      data: {
        userId: users[0].id,
        wasteType: "kepala",
        weightKg: 3.1,
        pointsEarned: 248,
        latitude: 5.5501,
        longitude: 95.3195,
        status: "verified",
      },
    }),
    prisma.wasteDeposit.create({
      data: {
        userId: users[1].id,
        wasteType: "kulit",
        weightKg: 3.8,
        pointsEarned: 380,
        latitude: 5.5467,
        longitude: 95.3312,
        notes: "Dari hasil tambak sendiri",
        status: "verified",
      },
    }),
    prisma.wasteDeposit.create({
      data: {
        userId: users[2].id,
        wasteType: "campuran",
        weightKg: 7.8,
        pointsEarned: 546,
        latitude: 5.5520,
        longitude: 95.3290,
        status: "pending",
      },
    }),
    prisma.wasteDeposit.create({
      data: {
        userId: users[2].id,
        wasteType: "kulit",
        weightKg: 7.1,
        pointsEarned: 710,
        latitude: 5.5550,
        longitude: 95.3220,
        notes: "Limbah dari restoran seafood",
        status: "verified",
      },
    }),
    prisma.wasteDeposit.create({
      data: {
        userId: users[0].id,
        wasteType: "campuran",
        weightKg: 4.5,
        pointsEarned: 315,
        latitude: 5.5490,
        longitude: 95.3260,
        status: "verified",
      },
    }),
    prisma.wasteDeposit.create({
      data: {
        userId: users[4].id,
        wasteType: "ekor",
        weightKg: 2.3,
        pointsEarned: 138,
        latitude: 5.5512,
        longitude: 95.3280,
        notes: "Limbah dari pasar ikan Lampulo",
        status: "verified",
      },
    }),
  ]);

  console.log(`✅ ${deposits.length} waste deposits created`);

  // ====== Create Articles ======
  const articles = await Promise.all([
    prisma.article.create({
      data: {
        title: "Chitin dari Limbah Udang: Potensi Besar untuk Industri",
        excerpt:
          "Chitin yang diekstrak dari kulit udang dapat digunakan dalam industri farmasi, kosmetik, dan pertanian. Pelajari bagaimana limbah bisa jadi emas.",
        content:
          "Chitin merupakan polimer alami yang banyak ditemukan pada kulit udang. Senyawa ini memiliki potensi besar dalam berbagai industri...",
        category: "edukasi",
        featured: true,
        readTime: "5 menit",
        color: "#5A9987",
      },
    }),
    prisma.article.create({
      data: {
        title: "Program Setoran Limbah Memasuki Fase 2 di Banda Aceh",
        excerpt:
          "Setelah sukses di fase pertama, program waste exchange EcoShrimp diperluas ke 5 kecamatan baru di Banda Aceh.",
        category: "program",
        readTime: "3 menit",
        color: "#F75E28",
      },
    }),
    prisma.article.create({
      data: {
        title: "Komunitas Nelayan Lampulo Raih 10.000 Green Points",
        excerpt:
          "Kelompok nelayan di Gampong Lampulo menjadi kontributor terbesar dalam pengumpulan limbah udang bulan ini.",
        category: "komunitas",
        readTime: "4 menit",
        color: "#2d8cf0",
      },
    }),
    prisma.article.create({
      data: {
        title: "5 Tips Menyimpan Limbah Udang Agar Tetap Berkualitas",
        excerpt:
          "Kualitas limbah menentukan jumlah poin yang didapat. Berikut cara tepat menyimpan limbah sebelum disetor.",
        category: "tips",
        readTime: "3 menit",
        color: "#e6a817",
      },
    }),
    prisma.article.create({
      data: {
        title: "Studi: Chitosan Efektif sebagai Pengawet Alami Makanan",
        excerpt:
          "Penelitian terbaru dari Universitas Syiah Kuala menunjukkan chitosan dari limbah udang dapat menggantikan pengawet sintetis.",
        category: "edukasi",
        readTime: "6 menit",
        color: "#5A9987",
      },
    }),
    prisma.article.create({
      data: {
        title: "Kolaborasi EcoShrimp dengan Dinas Kelautan Aceh",
        excerpt:
          "MoU ditandatangani untuk memperluas jangkauan program daur ulang limbah udang ke seluruh pesisir Aceh.",
        category: "program",
        readTime: "4 menit",
        color: "#F75E28",
      },
    }),
  ]);

  console.log(`✅ ${articles.length} articles created`);

  console.log("\n🎉 Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
