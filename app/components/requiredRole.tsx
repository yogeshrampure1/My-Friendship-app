"use client";
import { useAsgardeo } from "@asgardeo/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RequiredRoles({
  allowedRoles,
  children,
}: {
  allowedRoles: string[];
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAsgardeo();
  const router = useRouter();

  const normalizeRoles = (roles: string[] | undefined) => {
    if (!roles) return [];
    return roles.map((role) => role.toLowerCase());
  };
  const roles = normalizeRoles(user?.roles);

  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (!allowedRoles.some((role) => roles.includes(role))) {
    router.push("/");
    return null;
  }

  useEffect(() => {
    if (!allowedRoles.some((role) => roles.includes(role))) {
      router.push("/");
    }
  }, [allowedRoles, roles, router]);

  return <>{children}</>;
}
