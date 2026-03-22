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
      return { error: "Server error. Try again." };
    }

    const data = await res.json();
    const user = data[0];

    if (!user) {
      return { error: "User not found" };
    }

    if (user.password !== password) {
      return { error: "Invalid credentials" };
    }

    await setSession(user);

    redirect("/contact");
  } catch (error) {
    console.error("Login error:", error);
    return { error: "Login failed. Please try again." };
  }
};

export const logoutAction = async () => {
  await deleteSession();
  redirect("/login");
};
