import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "learn_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 hari

function getJwtSecret(): Uint8Array {
  const secret = process.env.AUTH_JWT_SECRET || "dev-learn-jwt-secret-change-me-2026";
  return new TextEncoder().encode(secret);
}

export interface SessionPayload {
  sub: string;
  role: "owner";
}

export async function signSessionToken(): Promise<string> {
  return new SignJWT({ sub: "owner-1", role: "owner" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(getJwtSecret());
}

export async function verifySessionToken(token: string | undefined): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getJwtSecret(), {
      algorithms: ["HS256"],
    });
    if (payload.role !== "owner" || typeof payload.sub !== "string") {
      return null;
    }
    return { sub: payload.sub, role: "owner" };
  } catch {
    return null;
  }
}

export async function getCurrentSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function isSecureRequest(req?: Request): boolean {
  if (process.env.COOKIE_SECURE === "true") return true;
  if (process.env.COOKIE_SECURE === "false") return false;
  if (!req) return false;
  const proto = req.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim() === "https";
  return req.url.startsWith("https://");
}

export function buildSessionCookie(token: string, secure = false) {
  return {
    name: SESSION_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "lax" as const,
    secure,
    path: "/",
    maxAge: SESSION_MAX_AGE,
  };
}

export function buildClearSessionCookie(secure = false) {
  return {
    name: SESSION_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax" as const,
    secure,
    path: "/",
    maxAge: 0,
  };
}
