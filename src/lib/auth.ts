import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secretKey = process.env.JWT_SECRET || "fasiliticare-default-secret-key-2026";
const key = new TextEncoder().encode(secretKey);

export interface SessionPayload {
  id_user: number;
  username: string;
  role: "admin" | "user";
  id_anggota?: number | null;
  nomor_kamar?: string | null;
  nama_lengkap?: string | null;
}

export async function encryptSession(payload: SessionPayload) {
  return await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(key);
}

export async function decryptSession(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
    });
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("fasiliticare_session")?.value;
  if (!sessionCookie) return null;
  return await decryptSession(sessionCookie);
}
