import { NextResponse } from "next/server";
import { db } from "../../../db";
import { waitlist } from "@/db/schema";
import { eq } from "drizzle-orm";

// 1. Fixed: Changed to a named export
export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    // 2. Fixed: Added 'return' so execution stops if email is missing
    if (!email) {
      return NextResponse.json(
        { error: "Email is required" }, 
        { status: 400 }
      );
    }

    const existingEmail = await db
      .select()
      .from(waitlist)
      .where(eq(waitlist.email, email))
      .get();

    if (existingEmail) {
      return NextResponse.json(
        { error: "Email already exists" },
        { status: 400 }
      );
    }

    // Optional tip: You don't need 'email: email', just 'email' works in modern JS!
    const selectDB = await db
      .insert(waitlist)
      .values({ email }) 
      .returning();

    return NextResponse.json({
      message: "Email successfully added",
      selectDB: selectDB,
    });
    
  } catch (error) {
    console.error('Error adding your email:', error);
    
    // 3. Fixed: Cleaned up the typo string
    return NextResponse.json(
        { error: "Couldn't add your email" },
        { status: 500 }
    );
  }
}