"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { FEATURES, STEPS } from "@/lib/data";
import { Icon } from "lucide-react";
import { SectionHeading, SectionLabel } from "@/components/reusable";

const placeholderOptions = [
  "Enter something...",
  "Type your name...",
  "What are you thinking?",
  "Share your thoughts...",
  "Write something here...",
];

export default function Home() {
  const [placeholder, setPlaceholder] = React.useState("Enter something...");
  const inputValue = useRef("");

  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholder((prev) => {
        const currentIndex = placeholderOptions.indexOf(prev);
        const nextIndex = (currentIndex + 1) % placeholderOptions.length;
        return placeholderOptions[nextIndex];
      });
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-black font-sans text-white">
      My First Auth App
      <textarea
        className="border border-gray-300 rounded-md px-4 py-2 mt-4 w-full max-w-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white dark:border-gray-600"
        placeholder={placeholder}
        value={inputValue.current}
        onChange={(e) => (inputValue.current = e.target.value)}
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded-md mt-4">
        Submit
      </button>
      {/* FEATURES */}
      <section className="px-4 pb-32">
        <div className="mx-auto mb-14 max-w-5xl text-center">
          <SectionLabel>Everything you need</SectionLabel>
          <SectionHeading gray="From prompt" blue="to production." />
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/6 bg-white/6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              className="group bg-[#0a0a0a] p-7 hover:bg-[#0f0f0f]"
            >
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/8 bg-white/4 group-hover:border-white/15 group-hover:bg-white/8">
                <Icon className="h-4 w-4 text-white/60 group-hover:text-blue-400/70" />
              </div>
              <p className="mb-2 text-sm font-semibold">{label}</p>
              <p className="text-sm leading-relaxed text-white/40">{desc}</p>
            </div>
          ))}
        </div>
      </section>
      {/* HOW IT WORKS */}
      <section className="px-4 pb-32">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <SectionLabel>How it works</SectionLabel>
          <SectionHeading gray="Four steps" blue="to a working app." />
        </div>

        <div className="mx-auto max-w-3xl">
          {STEPS.map((step, i) => (
            <div key={step.number} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/4">
                  <span className="font-mono text-xs font-semibold text-white/50">
                    {step.number}
                  </span>
                </div>

                {i < STEPS.length - 1 && (
                  <div className="mt-2 h-full w-px bg-white/6" />
                )}
              </div>

              <div className="pb-10 pt-1.5">
                <p className="mb-1.5 text-sm font-semibold sm:text-base">
                  {step.label}
                </p>

                <p className="text-sm leading-relaxed text-white/40">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
