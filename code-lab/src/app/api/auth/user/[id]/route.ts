import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { user } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Find user by ID
    const users = await db.select().from(user).where(eq(user.id, id));

    if (users.length === 0) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const foundUser = users[0];

    // Return user data without password
    return NextResponse.json({
      id: foundUser.id,
      firstName: foundUser.firstName,
      lastName: foundUser.lastName,
      name: foundUser.name,
      email: foundUser.email,
      avatar: foundUser.image,
    });
  } catch (error) {
    console.error("Get user error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
