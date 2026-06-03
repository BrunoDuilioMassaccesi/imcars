"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function AdminLogout() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <button
      onClick={logout}
      className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors"
    >
      <LogOut size={16} />
      Salir
    </button>
  );
}
