"use client";

import { logoutAction } from "../actions/auth";
import { useRouter} from "next/navigation";

const LogoutButton = () => {
  const router= useRouter();
  const handleLogout = async () => {
    try {
      await logoutAction();
      //The redirect happens in the server action
      //this client-side redirect is a fallback
      //redirect("/login");
      router.push("./login");
      router.refresh();

    } catch (error) {
      console.group("Logout failed:  ", error);
    }
  };
  return (
    <button
      className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors cursor-pointer"
      onClick={handleLogout}
    >
      Logout
    </button>
  );
};

export default LogoutButton;
