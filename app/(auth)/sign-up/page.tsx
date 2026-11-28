"use client";
import { SignUp } from "@asgardeo/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <SignUp showTitle={false} showSubtitle={false} />
    </div>
  );
}
