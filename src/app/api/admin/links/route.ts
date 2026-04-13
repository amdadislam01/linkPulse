import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Link from "@/lib/models/Link";
import AuditLog from "@/lib/models/AuditLog";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search") || "";

    await dbConnect();

    const query = search ? {
      $or: [
        { originalUrl: { $regex: search, $options: "i" } },
        { shortCode: { $regex: search, $options: "i" } },
      ]
    } : {};

    const links = await Link.find(query)
      .populate("userId", "name email")
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Link.countDocuments(query);

    return NextResponse.json({
      links,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      }
    });
  } catch (error: any) {
    return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ message: "Missing link ID" }, { status: 400 });
    }

    await dbConnect();

    const link = await Link.findById(id);
    if (!link) {
      return NextResponse.json({ message: "Link not found" }, { status: 404 });
    }

    await Link.findByIdAndDelete(id);

    await AuditLog.create({
      action: "DELETE_LINK",
      adminId: (session.user as any).id,
      targetId: id,
      targetType: "link",
      details: `Deleted link: ${link.shortCode} pointing to ${link.originalUrl}`,
    });

    return NextResponse.json({ message: "Link deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
  }
}
