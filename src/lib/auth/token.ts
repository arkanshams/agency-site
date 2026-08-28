import { SignJWT, jwtVerify } from "jose";

/** JWT session payload stored in the httpOnly cookie. Edge-safe (jose). */
export interface SessionPayload {
  sub: string; // user id
  email: string;
  name: string;
  role: string;
  [key: string]: unknown;
}

export const SESSION_COOKIE = "fs_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days
const ALG = "HS256";

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s) throw new Error("AUTH_SECRET is not set");
  return new TextEncoder().encode(s);
}

export async function signSession(
  payload: SessionPayload,
  maxAge = SESSION_MAX_AGE
): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: ALG })
    .setIssuedAt()
    .setExpirationTime(`${maxAge}s`)
    .sign(secret());
}

export async function verifySession(
  token: string | undefined
): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload as SessionPayload;
  } catch {
    return null;
  }
}
