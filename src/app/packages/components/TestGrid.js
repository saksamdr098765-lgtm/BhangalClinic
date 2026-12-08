import { tests } from "@/app/data/tests";
import TestCard from "@/app/components/TestCard";
import { Suspense } from "react";
import TestGridCategoryChips from "./TestGridCategoryChips";
import TestGridClientController from "./TestGridClientController";

const DEFAULT_LIMIT = 10;

export default function TestGrid() {
  const categories = ["All", ...Array.from(new Set(tests.map((t) => t.category))).sort()];
  const defaultTests = tests.slice(0, DEFAULT_LIMIT);

  return (
    <section
      id="test-grid"
      className="bg-slate-50 py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8 md:mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">
            Laboratory Tests
          </p>

          <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl lg:text-5xl">
            {tests.length}+ Tests Available
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Browse laboratory tests by category. Home sample collection
            and digital reports are available for most tests.
          </p>
        </div>

        {/* Category Chips */}
        <Suspense
          fallback={
            <div className="mb-8 -mx-4 overflow-x-auto px-4 scrollbar-hide">
              <div className="flex w-max gap-3">
                {categories.map((category) => (
                  <a
                    key={category}
                    href={category === "All" ? "/packages#test-grid" : `/packages?category=${category}#test-grid`}
                    className={`whitespace-nowrap rounded-full border px-5 py-2 text-sm font-semibold transition-all ${
                      category === "All"
                        ? "border-blue-600 bg-blue-600 text-white shadow-md"
                        : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-600"
                    }`}
                  >
                    {category}
                  </a>
                ))}
              </div>
            </div>
          }
        >
          <TestGridCategoryChips categories={categories} />
        </Suspense>

        {/* Showing */}
        <div id="test-grid-showing" className="mb-6 text-sm text-slate-500">
          Showing{" "}
          <span className="font-semibold text-slate-900">
            {defaultTests.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-slate-900">
            {tests.length}
          </span>{" "}
          tests
        </div>

        {/* Server-rendered default test cards (always in static HTML) */}
        <div id="default-tests-grid" className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {defaultTests.map((test) => (
            <TestCard
              key={test.slug}
              test={test}
            />
          ))}
        </div>

        {/* Interactive client load more & category filter handler */}
        <Suspense
          fallback={
            <div className="mt-10 flex justify-center">
              <span className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-blue-700 sm:w-auto sm:min-w-[220px]">
                Load More Tests
              </span>
            </div>
          }
        >
          <TestGridClientController allTests={tests} defaultLimit={DEFAULT_LIMIT} />
        </Suspense>
      </div>
    </section>
  );
}
