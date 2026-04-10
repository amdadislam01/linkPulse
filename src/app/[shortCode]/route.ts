import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Link from "@/lib/models/Link";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ shortCode: string }> }
) {
  try {
    const { shortCode } = await params;

    await dbConnect();

    const link = await Link.findOneAndUpdate(
      { shortCode },
      { $inc: { clicks: 1 } },
      { new: true }
    );

    if (!link) {
      // If shortCode not found, we can redirect to a 404 page or back to home
      return NextResponse.redirect(new URL("/", req.url));
    }

    return NextResponse.redirect(new URL(link.originalUrl));
  } catch (error) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
