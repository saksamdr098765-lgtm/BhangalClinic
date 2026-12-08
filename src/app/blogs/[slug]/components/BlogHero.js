import SITE_CONFIG from "@/app/SITE_CONFIG";
import Image from "next/image";
import Link from "next/link";
import { FiCalendar, FiClock, FiUser, FiCheck, FiInfo, FiArrowRight } from "react-icons/fi";

export default function BlogHero({ blog }) {
  return (
    <section className="space-y-6 sm:space-y-8 lg:space-y-10">
      {/* Category */}
      <div>
        <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold tracking-wide text-sky-700 sm:px-4 sm:py-1.5 sm:text-sm">
          {blog.category}
        </span>
      </div>

      {/* Title */}
      <div className="max-w-4xl">
        <h1 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl xl:text-6xl">
          {blog.title}
        </h1>

        {/* Quick Answer Definition */}
        {blog.quickDefinition && (
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/80 p-4 sm:p-5 text-slate-800 shadow-sm">
            <div className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center rounded-lg bg-sky-600 p-2 text-white shadow-sm shrink-0">
                <FiInfo className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sky-800">
                  Quick Definition
                </p>
                <p className="mt-1 text-sm sm:text-base leading-relaxed text-slate-700 font-medium">
                  {blog.quickDefinition}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Top CTA Block */}
        {blog.topCta && (
          <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 shadow-sm">
            {blog.topCta.note && (
              <p className="text-xs sm:text-sm text-slate-700 font-medium">
                {blog.topCta.note}
              </p>
            )}
            {blog.topCta.links?.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium">
                {blog.topCta.links.map((link, idx) => (
                  <Link
                    key={idx}
                    href={link.href}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-700 transition hover:border-sky-500 hover:text-sky-600 shadow-xs"
                  >
                    <span>{link.label}</span>
                    <FiArrowRight className="h-3 w-3 text-slate-400" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        <p className="mt-4 text-base leading-7 text-slate-600 sm:mt-5 sm:text-lg sm:leading-8 lg:text-xl">
          {blog.excerpt}
        </p>

        {/* Trust Badges */}
        {blog.cta?.features?.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
            {blog.cta.features.map((feature, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 sm:text-sm"
              >
                <FiCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                {feature}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Author & Meta */}
      <div className="flex flex-col gap-5 border-y border-slate-200 py-5 sm:flex-row sm:items-center sm:justify-between sm:py-6">
        {/* Author */}
        <div className="flex items-center gap-3">
          {blog.author.image ? (
            <Image
              src={SITE_CONFIG.logo}
              alt={blog.author.name}
              width={56}
              height={56}
              sizes="56px"
              className="h-12 w-12 rounded-full object-cover ring-2 ring-sky-100 sm:h-14 sm:w-14"
            />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 text-sky-600 sm:h-14 sm:w-14">
              <FiUser className="h-6 w-6" />
            </div>
          )}

          <div>
            <p className="font-semibold text-slate-900">{blog.author.name}</p>
            <p className="text-sm text-slate-500">Diagnostic Centre, Garhshankar</p>
          </div>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-5 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <FiCalendar className="text-sky-600" />
            <span>{blog.publishedAt}</span>
          </div>

          <div className="flex items-center gap-2">
            <FiClock className="text-sky-600" />
            <span>{blog.readingTime}</span>
          </div>
        </div>
      </div>

      {/* Cover Image */}
      <div className="overflow-hidden rounded-2xl bg-slate-50 shadow-lg ring-1 ring-slate-200 sm:rounded-3xl">
        <Image
          src={blog.coverImage}
          alt={blog.title}
          width={1600}
          height={900}
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
          className="aspect-[16/9] h-auto w-full object-contain transition-transform duration-500 hover:scale-105"
        />
      </div>
    </section>
  );
}