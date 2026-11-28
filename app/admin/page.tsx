"use client";

import RequiredRoles from "../components/requiredRole";

export default function AdminPage() {
  return (
    <RequiredRoles allowedRoles={["admin"]}>
      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        Admin Page
      </div>
    </RequiredRoles>
  );
}
