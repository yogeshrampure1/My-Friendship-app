import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignOutButton,
  SignUpButton,
  UserDropdown,
} from "@asgardeo/nextjs";
import Link from "next/link";
import React from "react";

const SiteHeader = () => {
  return (
    <header className="sticky top-0 z-10 flex items-center bg-zinc-50 px-4 py-3 dark:bg-black">
      <Link
        href="/"
        className="text-lg font-semibold text-gray-800 dark:text-gray-200 tracking-tight"
      >
        My First Auth App
      </Link>
      <nav className="ml-auto flex items-center gap-3">
        <SignedIn>
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="text-gray-800 dark:text-gray-200 hover:underline"
            >
              Dashboard
            </Link>
            <Link
              href="/admin"
              className="text-gray-800 dark:text-gray-200 hover:underline"
            >
              Admin
            </Link>
            <SignOutButton />
            <UserDropdown />
          </div>
        </SignedIn>
        <SignedOut>
          <div className="flex items-center gap-3">
            <SignInButton />
            <Link
              href="/sign-up"
              className="text-gray-800 dark:text-gray-200 hover:underline"
            >
              Sign Up
            </Link>
          </div>
        </SignedOut>
      </nav>
    </header>
  );
};

export default SiteHeader;
