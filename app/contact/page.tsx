import ContactList from "../_components/ContactList";
import { getSession } from "../_lib/session";
import { getContacts } from "../_lib/api";

const ContactPage = async () => {
  const user = await getSession();

  // Handle no user
  if (!user || !user.id) {
    return (
      <div>
        Please{" "}
        <a href="/login" className="text-blue-600 hover:underline">
          Login
        </a>{" "}
        to view contacts
      </div>
    );
  }

  // SAFE conversion
  const userId = Number(user.id);

  if (isNaN(userId)) {
    return <div>Invalid user session. Please login again.</div>;
  }

  let contacts = [];

  try {
    contacts = await getContacts(userId);
  } catch (error) {
    console.error("Error loading contacts:", error);
    contacts = [];
  }

  //  Handle empty
  if (!contacts || contacts.length === 0) {
    return (
      <div>
        Please{" "}
        <a href="/contact/new" className="text-blue-600 hover:underline">
          Add a contact
        </a>{" "}
        to your contact list
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1>Your contacts</h1>
        <a
          href="/contact/new"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
        >
          Add Contact
        </a>
      </div>

      <ContactList contacts={contacts} />
    </div>
  );
};

export default ContactPage;