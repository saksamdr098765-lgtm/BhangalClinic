"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import PackageCard from "@/app/components/PackageCard";
import { FiArrowRight } from "react-icons/fi";

export default function PackagesClientController({ allPackages = [] }) {
  const searchParams = useSearchParams();
  const search = searchParams?.get("search")?.toLowerCase() || "";
  const tag = searchParams?.get("tag")?.toLowerCase() || "";
  const paramLimit = parseInt(searchParams?.get("limit") || "6", 10);

  const [extraLimit, setExtraLimit] = useState(0);
  const [clientLimit, setClientLimit] = useState(paramLimit);

  const hasFilter = Boolean(search || tag);

  // Update server elements when filter is active
  useEffect(() => {
    const defaultGrid = document.getElementById("default-packages-grid");
    const titleEl = document.getElementById("packages-title");
    const subHeadingEl = document.getElementById("packages-subheading");
    const countEl = document.getElementById("packages-count");

    if (hasFilter) {
      if (defaultGrid) defaultGrid.style.display = "none";
      const filterLabel = tag
        ? `${tag.charAt(0).toUpperCase() + tag.slice(1)} Packages`
        : search
        ? `${search.charAt(0).toUpperCase() + search.slice(1)} Packages`
        : "Health Packages";

      if (titleEl) titleEl.innerText = filterLabel;
      if (subHeadingEl) subHeadingEl.innerText = `Choose Your ${filterLabel}`;
    } else {
      if (defaultGrid) defaultGrid.style.display = "";
      if (titleEl) titleEl.innerText = "Health Packages";
      if (subHeadingEl) subHeadingEl.innerText = "Choose Your Health Packages";
      if (countEl) countEl.innerText = `${allPackages.length} Packages Available`;
    }
  }, [hasFilter, search, tag, allPackages.length]);

  // If filtered by search/tag, compute filtered packages
  if (hasFilter) {
    const filtered = allPackages.filter((pkg) => {
      const matchesSearch =
        !search ||
        pkg.name.toLowerCase().includes(search) ||
        pkg.shortDescription?.toLowerCase().includes(search) ||
        pkg.description?.toLowerCase().includes(search) ||
        pkg.includedTests?.some((t) => typeof t === "string" && t.toLowerCase().includes(search));

      const matchesTag =
        !tag ||
        pkg.tags?.some((t) => t.toLowerCase() === tag);

      return matchesSearch && matchesTag;
    });

    const displayed = filtered.length > 0 ? filtered : allPackages.slice(0, 6);
    const visible = displayed.slice(0, clientLimit);
    const hasMore = clientLimit < displayed.length;

    return (
      <div className="mt-8">
        <div className="grid gap-10 sm:gap-14 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((pkg, index) => (
            <PackageCard
              key={pkg.id}
              location="packagesPage"
              pkg={pkg}
              featured={index < 2}
            />
          ))}
        </div>

        {hasMore && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => setClientLimit((prev) => prev + 6)}
              className="group inline-flex items-center gap-3 rounded-2xl border border-blue-200 bg-white px-7 py-3 text-sm font-semibold text-blue-600 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
            >
              Load More
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </div>
    );
  }

  // Unfiltered default view: render extra packages loaded via "Load More"
  const defaultBaseCount = 6;
  const extraPackages = allPackages.slice(defaultBaseCount, defaultBaseCount + extraLimit);
  const totalShown = defaultBaseCount + extraLimit;
  const hasMore = totalShown < allPackages.length;

  return (
    <>
      {extraPackages.length > 0 && (
        <div className="mt-10 grid gap-10 sm:gap-14 md:grid-cols-2 xl:grid-cols-3">
          {extraPackages.map((pkg, index) => (
            <PackageCard
              key={pkg.id}
              location="packagesPage"
              pkg={pkg}
              featured={false}
            />
          ))}
        </div>
      )}

      {hasMore && (
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => setExtraLimit((prev) => prev + 6)}
            className="group inline-flex items-center gap-3 rounded-2xl border border-blue-200 bg-white px-7 py-3 text-sm font-semibold text-blue-600 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
          >
            Load More
            <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      )}
    </>
  );
}
