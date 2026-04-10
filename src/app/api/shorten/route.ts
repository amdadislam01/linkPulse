import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { nanoid } from "nanoid";
import dbConnect from "@/lib/db";
import Link from "@/lib/models/Link";
import { authOptions } from "../auth/[...nextauth]/route";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { originalUrl, customAlias } = await req.json();

    if (!originalUrl) {
      return NextResponse.json({ message: "Original URL is required" }, { status: 400 });
    }

    await dbConnect();

    // Check if custom alias is already taken
    if (customAlias) {
      const existingAlias = await Link.findOne({ shortCode: customAlias });
      if (existingAlias) {
        return NextResponse.json({ message: "Custom alias already taken" }, { status: 400 });
      }
    }

    const shortCode = customAlias || nanoid(6);

    const newLink = await Link.create({
      userId: (session.user as any).id,
      originalUrl,
      shortCode,
    });

    return NextResponse.json(newLink, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: "Server error", error: error.message }, { status: 500 });
  }
}
