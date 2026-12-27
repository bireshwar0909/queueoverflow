import { NextResponse } from "next/server";
import getOrCreateDB from "@/models/server/dbsetup";
import getOrCreateStorage from "@/models/server/storageSetup";

export const runtime = "nodejs";

export async function POST() {
  try {
    await Promise.all([getOrCreateDB(), getOrCreateStorage()]);
    return NextResponse.json({ ok: true, message: "Database and storage ready" });
  } catch (error) {
    console.error("Setup failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to initialize Appwrite resources" },
      { status: 500 }
    );
  }
}