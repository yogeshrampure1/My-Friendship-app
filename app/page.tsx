"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { dummyPhotos, FEATURES, STEPS } from "@/lib/data";
import { ChevronLeft, ChevronRight, Heart, X } from "lucide-react";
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
  const [userIndex, setUserIndex] = React.useState(0);
  const [photoIndex, setPhotoIndex] = React.useState(0);
  const [userData, setUserData] = React.useState(null);
  const inputValue = useRef("");

  const fetchUserData = async () => {
    try {
      const response = await fetch(process.env.BASE_DB_URL + "/api/v1/user");
      if (!response.ok) {
        throw new Error("Failed to fetch user data");
      }
      const data = await response.json();
      console.log("Fetched user data:", data);
      setUserData(data);
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };
  useEffect(() => {
    fetchUserData();
  }, []);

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

  const showPreviousPhoto = () => {
    if (photoIndex === 0) {
      setPhotoIndex(
        (current) =>
          (current - 1 + dummyPhotos[userIndex].images.length) %
          dummyPhotos[userIndex].images.length,
      );
    } else {
      setPhotoIndex(
        (current) =>
          (current - 1 + dummyPhotos[userIndex].images.length) %
          dummyPhotos[userIndex].images.length,
      );
    }
  };

  const showNextPhoto = () => {
    setPhotoIndex(
      (current) => (current + 1) % dummyPhotos[userIndex].images.length,
    );
  };

  const showNextUser = () => {
    setUserIndex((current) => (current + 1) % dummyPhotos.length);
    setPhotoIndex(0); // Reset photo index when switching users
  };

  const handleLike = () => {
    // Handle like action here (e.g., send to server, update state, etc.)
    showNextUser();
  };
  const handleReject = () => {
    // Handle reject action here (e.g., send to server, update state, etc.)
    showNextUser();
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-black font-sans text-white">
      {/* FEATURES */}
      <section className="px-4 pb-32">
        <div className="relative mx-auto mb-10 w-full max-w-sm">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl">
            <Image
              src={dummyPhotos[userIndex].images[photoIndex]}
              alt={dummyPhotos[userIndex].images[photoIndex]}
              fill
              sizes="(max-width: 640px) 100vw, 384px"
              className="object-cover"
              priority
            />

            <button
              type="button"
              onClick={showPreviousPhoto}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white shadow-lg backdrop-blur transition hover:bg-black/80"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={showNextPhoto}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white shadow-lg backdrop-blur transition hover:bg-black/80"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-4">
              <button
                type="button"
                onClick={handleReject}
                aria-label="Reject"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white shadow-lg backdrop-blur transition hover:scale-105 hover:bg-black"
              >
                <X className="h-7 w-7" />
              </button>

              <button
                type="button"
                onClick={handleLike}
                aria-label="Like"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/70 shadow-lg backdrop-blur transition hover:scale-105 hover:bg-black"
              >
                <Heart className="h-7 w-7 fill-red-500 text-red-500" />
              </button>
            </div>
          </div>

          <h2 className="mt-4 text-center text-lg font-semibold">
            {dummyPhotos[userIndex].name}, {dummyPhotos[userIndex].age}
          </h2>
        </div>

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
      <textarea
        className="border border-gray-300 rounded-md px-4 py-2 mt-4 w-full max-w-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white dark:border-gray-600"
        placeholder={placeholder}
        value={inputValue.current}
        onChange={(e) => (inputValue.current = e.target.value)}
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded-md mt-4">
        Submit
      </button>
    </div>
  );
}
