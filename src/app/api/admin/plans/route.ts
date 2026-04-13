import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Plan from "@/lib/models/Plan";
import AuditLog from "@/lib/models/AuditLog";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const plans = await Plan.find({}).sort({ price: 1 });
    return NextResponse.json({ plans });
  } catch (error: any) {
    return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { name, price, linkLimit, features } = await req.json();

    await dbConnect();

    const plan = await Plan.create({ name, price, linkLimit, features });

    await AuditLog.create({
      action: "CREATE_PLAN",
      adminId: (session.user as any).id,
      targetId: plan._id,
      targetType: "plan",
      details: `Created new pricing plan: ${name} ($${price})`,
    });

    return NextResponse.json({ message: "Plan created successfully", plan });
  } catch (error: any) {
    return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id, name, price, linkLimit, features } = await req.json();

    await dbConnect();

    const plan = await Plan.findByIdAndUpdate(id, { name, price, linkLimit, features }, { new: true });

    if (!plan) {
      return NextResponse.json({ message: "Plan not found" }, { status: 404 });
    }

    await AuditLog.create({
      action: "UPDATE_PLAN",
      adminId: (session.user as any).id,
      targetId: id,
      targetType: "plan",
      details: `Updated pricing plan: ${name}`,
    });

    return NextResponse.json({ message: "Plan updated successfully", plan });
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
      return NextResponse.json({ message: "Missing plan ID" }, { status: 400 });
    }

    await dbConnect();

    const plan = await Plan.findById(id);
    if (!plan) {
      return NextResponse.json({ message: "Plan not found" }, { status: 404 });
    }

    await Plan.findByIdAndDelete(id);

    await AuditLog.create({
      action: "DELETE_PLAN",
      adminId: (session.user as any).id,
      targetId: id,
      targetType: "plan",
      details: `Deleted pricing plan: ${plan.name}`,
    });

    return NextResponse.json({ message: "Plan deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
  }
}
