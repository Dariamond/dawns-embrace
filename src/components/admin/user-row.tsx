"use client";

// A single row in the admin user list with a role toggle: "Make admin" /
// "Remove admin". Calls PATCH /api/admin/users/[id] and refreshes on success.

import { useRouter } from "next/navigation";
import { useState } from "react";

export type AdminUser = {
  id: string;
  email: string;
  name: string | null;
  role: "CUSTOMER" | "ADMIN";
};

export function UserRow({ user }: { user: AdminUser }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function toggleRole() {
    setBusy(true);
    try {
      const res = await fetch(`/api/admin/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: user.role === "ADMIN" ? "CUSTOMER" : "ADMIN",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error ?? "Update failed.");
      }
      router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <tr className="border-t border-gray-100 align-top">
      <td className="px-4 py-3 text-sm text-gray-700">{user.email}</td>
      <td className="px-4 py-3 text-sm text-gray-700">
        {user.name?.trim() || "—"}
      </td>
      <td className="px-4 py-3 text-sm">
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
            user.role === "ADMIN"
              ? "bg-persian-blue/15 text-persian-blue"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          {user.role}
        </span>
      </td>
      <td className="px-4 py-3 text-sm">
        <button
          type="button"
          onClick={toggleRole}
          disabled={busy}
          className="rounded border border-gray-300 px-2 py-1 text-xs font-medium text-gulf-blue disabled:opacity-60"
        >
          {user.role === "ADMIN" ? "Make customer" : "Make admin"}
        </button>
      </td>
    </tr>
  );
}
