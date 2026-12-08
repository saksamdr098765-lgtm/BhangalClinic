"use client";

import { useSearchParams } from "next/navigation";
import TrackingLink from "@/app/components/TrackingLink";

export default function TestGridCategoryChips({ categories = [] }) {
  const searchParams = useSearchParams();
  const selectedCategory = searchParams?.get("category") || "All";
  const search = searchParams?.get("search");
  const tag = searchParams?.get("tag");
  const limit = searchParams?.get("limit");

  const buildCategoryUrl = (cat) => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (tag) params.set("tag", tag);
    if (limit) params.set("limit", limit);
    if (cat !== "All") params.set("category", cat);
    const qs = params.toString();
    return `/packages${qs ? `?${qs}` : ""}#test-grid`;
  };

  return (
    <div className="mb-8 -mx-4 overflow-x-auto px-4 scrollbar-hide">
      <div className="flex w-max gap-3">
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <TrackingLink
              key={category}
              href={buildCategoryUrl(category)}
              tracking={`test-grid-category-${category}`}
              scroll={false}
              className={`whitespace-nowrap rounded-full border px-5 py-2 text-sm font-semibold transition-all ${
                active
                  ? "border-blue-600 bg-blue-600 text-white shadow-md"
                  : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-600"
              }`}
            >
              {category}
            </TrackingLink>
          );
        })}
      </div>
    </div>
  );
}
