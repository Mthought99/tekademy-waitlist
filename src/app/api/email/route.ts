
import { NextResponse } from "next/server";
import { db } from "../../../db";
import { waitlist } from "@/db/schema";
import { eq } from "drizzle-orm";

// export const dynamic = "force-static"; 
// export async function GET() {
//   return NextResponse.json({ 
//     status: "success", 
//     message: "API is connected and ready to receive data!" 
//   });
// }
export async function POST(req: Request) {
  try {
    const { email } = await req.json();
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
    return NextResponse.json(
        { error: "Couldn't add your email" },
        { status: 500 }
    );
  }
}