import { NextResponse } from "next/server";

export async function POST() {
  // In a real application, you might want to blacklist the token
  // For now, we'll just return a success response
  // The client should remove the token from localStorage

  return NextResponse.json({
    message: "Logout successful",
  });
}
