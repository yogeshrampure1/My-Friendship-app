"use client";
import { SignIn } from "@asgardeo/nextjs";
import Link from "next/link";

export default function SignInPage() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <SignIn />
      <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
        Don't have an account?{" "}
        <Link
          href="/sign-up"
          className="text-blue-500 hover:underline dark:text-blue-400"
        >
          Sign Up
        </Link>
      </p>
    </div>
  );
}
