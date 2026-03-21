const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://contact-backend-production-176d.up.railway.app";


// GET CONTACTS
export const getContacts = async (userId?: number) => {
  if (!userId) return [];

  try {
    const res = await fetch(
      `${API_URL}/contacts?userId=${userId}`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      console.error("Failed to fetch contacts");
      return [];
    }

    return await res.json();
  } catch (error) {
    console.error("API ERROR (getContacts):", error);
    return [];
  }
};


// GET SINGLE CONTACT
export const getContactById = async (id: string) => {
  try {
    const res = await fetch(`${API_URL}/contacts/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("Failed to fetch contact");
      return null;
    }

    return await res.json();
  } catch (error) {
    console.error("API ERROR (getContactById):", error);
    return null;
  }
};


// CREATE CONTACT
export const createContact = async (contact: any) => {
  try {
    const res = await fetch(`${API_URL}/contacts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(contact),
    });

    if (!res.ok) {
      console.error("Failed to create contact");
      return null;
    }

    return await res.json();
  } catch (error) {
    console.error("API ERROR (createContact):", error);
    return null;
  }
};


// UPDATE CONTACT
export const updateContact = async (id: string, contact: any) => {
  try {
    const res = await fetch(`${API_URL}/contacts/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(contact),
    });

    if (!res.ok) {
      console.error("Failed to update contact");
      return null;
    }

    return await res.json();
  } catch (error) {
    console.error("API ERROR (updateContact):", error);
    return null;
  }
};


// DELETE CONTACT
export const deleteContact = async (id: string) => {
  try {
    const res = await fetch(`${API_URL}/contacts/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      console.error("Failed to delete contact");
      return null;
    }

    return await res.json();
  } catch (error) {
    console.error("API ERROR (deleteContact):", error);
    return null;
  }
};