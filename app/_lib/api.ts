const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://contact-backend-production-176d.up.railway.app";

// GET CONTACTS
export const getContacts = async (userId?: number) => {
  if (!userId) return [];

  const res = await fetch(
    `${API_URL}/contacts?userId=${userId}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch contacts");
  }

  return res.json();
};

// GET SINGLE CONTACT
export const getContactById = async (id: string) => {
  const res = await fetch(`${API_URL}/contacts/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch contact");
  }

  return res.json();
};

// CREATE CONTACT
export const createContact = async (contact: any) => {
  const res = await fetch(`${API_URL}/contacts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(contact),
  });

  return res.json();
};

// UPDATE CONTACT
export const updateContact = async (id: string, contact: any) => {
  const res = await fetch(`${API_URL}/contacts/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(contact),
  });

  return res.json();
};

// DELETE CONTACT
export const deleteContact = async (id: string) => {
  const res = await fetch(`${API_URL}/contacts/${id}`, {
    method: "DELETE",
  });

  return res.json();
};