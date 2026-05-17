import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import { ok, fail, handleApiError } from "@/lib/api";
import { findDemoUser, signSession } from "@/lib/auth";
import { loginSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  try {
    const body = loginSchema.parse(await request.json());
    const user = findDemoUser(body.email);
    if (!user || body.password !== "AtomQuest@123") {
      return fail("Invalid email or password", 401);
    }

    const token = await signSession({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    });

    (await cookies()).set("atomgoal_session", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 8,
      path: "/"
    });

    return ok({ user: { id: user.id, email: user.email, name: user.name, role: user.role } });
  } catch (error) {
    return handleApiError(error);
  }
}
