import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignOutButton,
  SignUp,
  SignUpButton,
  UserDropdown,
} from "@asgardeo/nextjs";
import Link from "next/link";
import React from "react";

const SiteHeader = () => {
  return (
    <header className="sticky top-0 flex items-center justify-between bg-zinc-50 px-4 py-2 dark:bg-black">
      <Link
        href="/"
        className="text-lg font-semibold text-gray-800 dark:text-gray-200 tracking-tight"
      >
        My First Auth App
      </Link>
      <SignedIn>
        <Link
          href="/dashboard"
          className="text-gray-800 dark:text-gray-200 hover:underline mr-4"
        >
          Dashboard
        </Link>
        <Link
          href="/admin"
          className="text-gray-800 dark:text-gray-200 hover:underline mr-4"
        >
          Admin
        </Link>

        <SignOutButton />
        <UserDropdown />
      </SignedIn>
      <SignedOut>
        <SignInButton />
        <Link
          href="/sign-up"
          className="text-gray-800 dark:text-gray-200 hover:underline"
        >
          Sign Up
        </Link>
      </SignedOut>
    </header>
  );
};

export default SiteHeader;
