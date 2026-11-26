"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import {
  hashPassword,
  verifyPassword,
  createSession,
  destroySession,
} from "@/lib/auth";

function normalizePhone(raw: string) {
  return raw.replace(/\s+/g, "").trim();
}

export async function signup(
  _prev: { error?: string } | null,
  formData: FormData
) {
  const name = String(formData.get("name") || "").trim();
  const phone = normalizePhone(String(formData.get("phone") || ""));
  const password = String(formData.get("password") || "");

  if (!name || !phone || !password) {
    return { error: "Please fill in all fields." };
  }
  if (!/^0\d{9}$/.test(phone)) {
    return { error: "Enter a valid phone like 0912345678." };
  }
  if (password.length < 6) {
    return { error: "Password must be at least 6 characters." };
  }

  const existing = await prisma.user.findUnique({ where: { phone } });
  if (existing) {
    return { error: "That phone number already has an account. Try logging in." };
  }

  const user = await prisma.user.create({
    data: { name, phone, passwordHash: await hashPassword(password) },
  });

  await createSession(user.id);
  redirect("/predict");
}

export async function login(
  _prev: { error?: string } | null,
  formData: FormData
) {
  const phone = normalizePhone(String(formData.get("phone") || ""));
  const password = String(formData.get("password") || "");

  if (!phone || !password) {
    return { error: "Enter your phone and password." };
  }

  const user = await prisma.user.findUnique({ where: { phone } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return { error: "Wrong phone or password." };
  }

  await createSession(user.id);
  redirect(user.role === "ADMIN" ? "/admin" : "/predict");
}

export async function logout() {
  await destroySession();
  redirect("/");
}
