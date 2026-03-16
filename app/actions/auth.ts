"use server";

import axios from "axios";
import { redirect } from "next/navigation";
import { deleteSession, setSession } from "../_lib/session";

const API_URL = "http://localhost:3001";

export const loginAction = async (formData: FormData) => {
  const email = String(formData.get("email")).trim();
  const password = String(formData.get("password")).trim();

  const response = await axios.get(`${API_URL}/users`, {
    params: { email },
  });

  const user = response.data[0];

  if (!user) {
    throw new Error("User not found");
  }

  if (user.password !== password) {
    throw new Error("Invalid credentials");
  }

  await setSession(user);

  redirect("/contact");
};

export const logoutAction = async () => {
  await deleteSession();
  redirect("/login");
};