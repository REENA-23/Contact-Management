"use server";

import { revalidatePath } from "next/cache";
import {
  createContact,
  deleteContact,
  updateContact
} from "../_lib/api";
import { getSession } from "../_lib/session";
import { ContactType } from "../_types/contact";

export const createContactAction = async (
  prevState: any,
  formData: FormData
) => {
  const user = await getSession();

  // ✅ Safety check
  if (!user || !user.id) {
    return { error: "User not authenticated" };
  }

  const userId = Number(user.id);

  if (isNaN(userId)) {
    return { error: "Invalid user session" };
  }

  const newContact: ContactType = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    userId,
  };

  try {
    await createContact(newContact);
    revalidatePath("/contact");
    return { success: true };
  } catch (error) {
    console.log("Error creating contact:", error);
    return { error: "Failed to create contact" };
  }
};

export const updateContactAction = async (
  prevState: any,
  formData: FormData
) => {
  const id = formData.get("id") as string;
  const user = await getSession();

  // Safety check
  if (!user || !user.id) {
    return { error: "User not authenticated" };
  }

  const userId = Number(user.id);

  if (isNaN(userId)) {
    return { error: "Invalid user session" };
  }

  const updatedContact: ContactType = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    userId,
  };

  try {
    await updateContact(id, updatedContact);
    revalidatePath("/contact");
    return { success: true };
  } catch (error) {
    console.error("Error updating contact:", error);
    return { error: "Failed to update contact" };
  }
};

export const deleteContactAction = async (
  prevState: any,
  formData: FormData
) => {
  const id = formData.get("id") as string;

  try {
    await deleteContact(id);
    revalidatePath("/contact");
    return { success: true };
  } catch (error) {
    console.log("Error deleting contact:", error);
    return { error: "Failed to delete contact" };
  }
};