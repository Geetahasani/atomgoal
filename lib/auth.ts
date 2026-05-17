import { cookies } from "next/headers";
import { jwtVerify, SignJWT } from "jose";
import { demoUsers, type Role } from "./demo-data";

const secret = new TextEncoder().encode(process.env.JWT_SECRET ?? "atomgoal-dev-secret-change-me");

export type AuthSession = {
  id: string;
  email: string;
  name: string;
  role: Role;
};

export async function signSession(user: AuthSession) {
  return new SignJWT(user)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret);
}

export async function getSession(): Promise<AuthSession | null> {
  const token = (await cookies()).get("atomgoal_session")?.value;
  if (!token) return null;
  try {
    const verified = await jwtVerify(token, secret);
    return verified.payload as AuthSession;
  } catch {
    return null;
  }
}

export function can(role: Role, allowed: Role[]) {
  return allowed.includes(role);
}

export async function requireRole(allowed: Role[]) {
  const session = await getSession();
  if (!session || !can(session.role, allowed)) {
    return { error: Response.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  return { session };
}

export function findDemoUser(email: string) {
  return demoUsers.find((user) => user.email.toLowerCase() === email.toLowerCase());
}
