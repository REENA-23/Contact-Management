"use server";

import { redirect } from "next/navigation";
import { deleteSession, setSession } from "../_lib/session";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://contact-backend-production-176d.up.railway.app";

export const loginAction = async (formData: FormData) => {
  const email = String(formData.get("email")).trim();
  const password = String(formData.get("password")).trim();

  try {
    const res = await fetch(`${API_URL}/users?email=${email}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch user");
    }

    const data = await res.json();
    const user = data[0];

    if (!user) {
      throw new Error("User not found");
    }

    if (user.password !== password) {
      throw new Error("Invalid credentials");
    }

    await setSession(user);

    redirect("/contact");
  } catch (error) {
    console.error("Login error:", error);
    throw new Error("Login failed");
  }
};

export const logoutAction = async () => {
  await deleteSession();
  redirect("/login");
};