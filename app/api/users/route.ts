import { db } from "@/database/drizzle";
import { users } from "@/database/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const allUsers = await db.select().from(users);
    return NextResponse.json(allUsers);
  } catch (error) {
    console.error("Kullanıcılar getirilirken hata oluştu:", error);
    return NextResponse.json(
      { error: "Kullanıcılar getirilemedi", details: error instanceof Error ? error.message : "Bilinmeyen hata" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    const userToDelete = await db.select().from(users).where(eq(users.id, id));

    if (userToDelete[0]?.role === "ADMIN") {
      return NextResponse.json(
        { error: "Admin kullanıcılar silinemez" },
        { status: 403 }
      );
    }

    await db.delete(users).where(eq(users.id, id));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Kullanıcı silinirken hata oluştu:", error);
    return NextResponse.json(
      { error: "Kullanıcı silinemedi", details: error instanceof Error ? error.message : "Bilinmeyen hata" },
      { status: 500 }
    );
  }
}