import { packages } from "@/app/data/packages";
import PackageCard from "@/app/components/PackageCard";
import { Suspense } from "react";
import PackagesClientController from "./PackagesClientController";
import { FiArrowRight } from "react-icons/fi";

export default function PackagesPage() {
  const defaultPackages = packages.slice(0, 6);

  return (
    <section
      id="packages-list"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-5 pb-24"
    >
      {/* Background */}
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-100/60 blur-[140px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-100/50 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Hero */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-blue-100 bg-white px-5 py-2 text-sm font-medium text-blue-700">
            Preventive Healthcare
          </span>

          <h2 id="packages-title" className="mt-7 text-5xl font-black tracking-tight text-nowrap text-blue-500 lg:text-7xl">
            Health Packages
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600">
            Discover comprehensive diagnostic packages designed for
            preventive healthcare, routine wellness, and early disease
            detection with convenient home sample collection.
          </p>
        </div>

        {/* Section Header */}
        <div className="mt-20 flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
              Available Packages
            </p>

            <h2 id="packages-subheading" className="mt-3 text-4xl font-black text-slate-900">
              Choose Your Health Packages
            </h2>
          </div>

          <p id="packages-count" className="hidden text-slate-500 lg:block">
            {packages.length} Packages Available
          </p>
        </div>

        {/* Server-rendered default package cards (always in static HTML) */}
        <div id="default-packages-grid" className="mt-10 grid gap-10 sm:gap-14 md:grid-cols-2 xl:grid-cols-3">
          {defaultPackages.map((pkg, index) => (
            <PackageCard
              key={pkg.id}
              location="packagesPage"
              pkg={pkg}
              featured={index < 2}
            />
          ))}
        </div>

        {/* Interactive client load more & search filter */}
        <Suspense fallback={
          <div className="mt-14 flex justify-center">
            <span className="group inline-flex items-center gap-3 rounded-2xl border border-blue-200 bg-white px-7 py-3 text-sm font-semibold text-blue-600 shadow-sm">
              Load More
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        }>
          <PackagesClientController allPackages={packages} />
        </Suspense>
      </div>
    </section>
  );
}
