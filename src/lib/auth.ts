import { cookies } from "next/headers";
import crypto from "crypto";

const IS_PROD = process.env.NODE_ENV === "production";
const SECRET = process.env.ADMIN_SECRET || (IS_PROD ? "" : "dev-local-secret-only");
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || (IS_PROD ? "" : "admin123");
const SESSION_COOKIE = "admin_session";
const SESSION_DURATION = 24 * 60 * 60 * 1000;

function getSigningSecret(): string {
  if (!SECRET) {
    throw new Error("ADMIN_SECRET must be configured in production.");
  }
  return SECRET;
}

function createSessionToken(): string {
  const payload = JSON.stringify({
    role: "admin",
    exp: Date.now() + SESSION_DURATION,
    nonce: crypto.randomBytes(16).toString("hex"),
  });
  const signature = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
  return Buffer.from(payload).toString("base64") + "." + signature;
}

function verifySessionToken(token: string): boolean {
  try {
    if (!SECRET) return false;
    const [payloadB64, signature] = token.split(".");
    if (!payloadB64 || !signature) return false;

    const payload = Buffer.from(payloadB64, "base64").toString("utf-8");
    const expectedSig = crypto
      .createHmac("sha256", SECRET)
      .update(payload)
      .digest("hex");

    const sigBuf = Buffer.from(signature, "utf-8");
    const expBuf = Buffer.from(expectedSig, "utf-8");
    if (sigBuf.length !== expBuf.length) return false;
    if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;

    const data = JSON.parse(payload);
    if (typeof data.exp !== "number" || data.exp < Date.now()) return false;
    if (data.role !== "admin") return false;

    return true;
  } catch {
    return false;
  }
}

export async function login(password: string): Promise<boolean> {
  if (!ADMIN_PASSWORD || !SECRET) return false;

  const passBuf = Buffer.from(password, "utf-8");
  const expectedBuf = Buffer.from(ADMIN_PASSWORD, "utf-8");
  if (passBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(passBuf, expectedBuf)) return false;

  const token = createSessionToken();
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: IS_PROD,
    sameSite: "strict",
    maxAge: SESSION_DURATION / 1000,
    path: "/",
  });

  return true;
}

export async function logout(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return false;
  return verifySessionToken(token);
}

export function verifyToken(token: string): boolean {
  return verifySessionToken(token);
}
