"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function HeroFilterHandler() {
  const searchParams = useSearchParams();
  const search = searchParams?.get("search");
  const tag = searchParams?.get("tag");

  useEffect(() => {
    const heroEl = document.getElementById("packages-hero");
    if (heroEl) {
      if (search || tag) {
        heroEl.style.display = "none";
      } else {
        heroEl.style.display = "";
      }
    }
  }, [search, tag]);

  return null;
}
