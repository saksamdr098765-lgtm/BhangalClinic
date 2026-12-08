"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import TestCard from "@/app/components/TestCard";

export default function TestGridClientController({ allTests = [], defaultLimit = 10 }) {
  const searchParams = useSearchParams();
  const selectedCategory = searchParams?.get("category") || "All";

  const [extraLimit, setExtraLimit] = useState(0);
  const [categoryLimit, setCategoryLimit] = useState(defaultLimit);

  const isCategoryFiltered = selectedCategory !== "All";

  const filteredTests = isCategoryFiltered
    ? allTests.filter((t) => t.category === selectedCategory)
    : allTests;

  // Manage visibility of server-rendered default grid and showing text
  useEffect(() => {
    const defaultGrid = document.getElementById("default-tests-grid");
    const showingEl = document.getElementById("test-grid-showing");

    if (isCategoryFiltered) {
      if (defaultGrid) defaultGrid.style.display = "none";
      if (showingEl) {
        const visibleCount = Math.min(categoryLimit, filteredTests.length);
        showingEl.innerHTML = `Showing <span class="font-semibold text-slate-900">${visibleCount}</span> of <span class="font-semibold text-slate-900">${filteredTests.length}</span> tests`;
      }
    } else {
      if (defaultGrid) defaultGrid.style.display = "";
      if (showingEl) {
        const visibleCount = Math.min(defaultLimit + extraLimit, allTests.length);
        showingEl.innerHTML = `Showing <span class="font-semibold text-slate-900">${visibleCount}</span> of <span class="font-semibold text-slate-900">${allTests.length}</span> tests`;
      }
    }
  }, [isCategoryFiltered, categoryLimit, extraLimit, filteredTests.length, allTests.length, defaultLimit]);

  // If a category other than "All" is selected
  if (isCategoryFiltered) {
    const visibleTests = filteredTests.slice(0, categoryLimit);
    const hasMore = categoryLimit < filteredTests.length;

    return (
      <div className="mt-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleTests.map((test) => (
            <TestCard key={test.slug} test={test} />
          ))}
        </div>

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setCategoryLimit((prev) => prev + 10)}
              className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-blue-700 sm:w-auto sm:min-w-[220px]"
            >
              Load More Tests
            </button>
          </div>
        )}
      </div>
    );
  }

  // Default "All" view: render extra tests loaded via "Load More Tests"
  const extraTests = allTests.slice(defaultLimit, defaultLimit + extraLimit);
  const totalShown = defaultLimit + extraLimit;
  const hasMore = totalShown < allTests.length;

  return (
    <>
      {extraTests.length > 0 && (
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {extraTests.map((test) => (
            <TestCard key={test.slug} test={test} />
          ))}
        </div>
      )}

      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setExtraLimit((prev) => prev + 10)}
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-blue-700 sm:w-auto sm:min-w-[220px]"
          >
            Load More Tests
          </button>
        </div>
      )}
    </>
  );
}
