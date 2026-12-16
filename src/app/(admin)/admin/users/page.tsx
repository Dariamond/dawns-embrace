// Admin user management: list all users and toggle roles (make someone an
// admin or remove the admin flag).

import { UserRow } from "@/components/admin/user-row";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({
    orderBy: { email: "asc" },
  });

  return (
    <div>
      <h1 className="text-3xl font-bold text-gulf-blue">Users</h1>
      <p className="mt-1 text-sm text-gray-500">
        All registered users and their roles.
      </p>

      <section className="mt-8 overflow-x-auto rounded-xl bg-brand-white p-6 shadow-sm">
        <table className="w-full min-w-[640px] text-left">
          <thead>
            <tr className="text-xs uppercase tracking-wide text-gray-400">
              <th className="px-4 py-2 font-medium">Email</th>
              <th className="px-4 py-2 font-medium">Name</th>
              <th className="px-4 py-2 font-medium">Role</th>
              <th className="px-4 py-2 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <UserRow
                key={user.id}
                user={{
                  id: user.id,
                  email: user.email,
                  name: user.name,
                  role: user.role,
                }}
              />
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
