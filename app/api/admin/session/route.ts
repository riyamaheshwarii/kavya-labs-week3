import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json(
      { authenticated: false },
      { status: 401 }
    );
  }

  const adminEmail = process.env.ADMIN_EMAIL;

  if (
    !adminEmail ||
    session.user.email?.toLowerCase() !== adminEmail.toLowerCase()
  ) {
    return NextResponse.json(
      { authenticated: true, isAdmin: false },
      { status: 403 }
    );
  }

  return NextResponse.json({
    authenticated: true,
    isAdmin: true,
    user: session.user,
  });
}