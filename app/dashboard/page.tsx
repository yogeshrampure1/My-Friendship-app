"use client";

import { useAsgardeo } from "@asgardeo/nextjs";

export default function DashboardPage() {
  const { user, isLoading } = useAsgardeo();

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      Dashboard Page
    </div>
  );
}
