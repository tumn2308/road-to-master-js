import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { nanoid } from "nanoid";
import { config } from "dotenv";
import bcrypt from "bcryptjs";

config({ path: ".env.local" });

import { user } from "./schema";

// Initialize database connection
const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

async function createTestUser() {
  console.log("🧪 Creating test user...\n");

  try {
    // Hash password
    const hashedPassword = await bcrypt.hash("password123", 12);

    const testUser = {
      id: nanoid(),
      firstName: "Test",
      lastName: "User",
      name: "Test User",
      email: "test@example.com",
      password: hashedPassword,
      emailVerified: true,
      image: "https://i.pravatar.cc/150?img=1",
      role: "user" as const,
      plan: "free" as const,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await db.insert(user).values(testUser);
    console.log("✅ Test user created successfully!");
    console.log("Email: test@example.com");
    console.log("Password: password123");
  } catch (error) {
    if (error instanceof Error && error.message.includes("duplicate key")) {
      console.log("⚠️  Test user already exists");
    } else {
      console.error("❌ Error creating test user:", error);
    }
  }
}

// Allow running directly via tsx
if (require.main === module) {
  createTestUser()
    .then(() => {
      console.log("\n🎉 Test user setup complete!");
      process.exit(0);
    })
    .catch((e) => {
      console.error("💥 Setup failed:", e);
      process.exit(1);
    });
}
