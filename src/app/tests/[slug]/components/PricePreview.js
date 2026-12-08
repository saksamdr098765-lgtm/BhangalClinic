import TrackingLink from "@/app/components/TrackingLink";
import {
  FiArrowRight,
  FiTag,
} from "react-icons/fi";

export default function PricePreview({ pricePreview }) {
  return (
    <section className="bg-sky-50 py-16 lg:py-20">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">


        <div className="flex flex-col items-center justify-between gap-8 rounded-3xl bg-white p-8 shadow-sm lg:flex-row lg:p-12">


          {/* Left */}

          <div>

            <div className="flex items-center gap-2 text-sky-600">

              <FiTag />

              <span className="font-semibold">
                Test Price
              </span>

            </div>


            <h2 className="mt-4 text-3xl font-bold text-slate-900">

              {pricePreview.title}

            </h2>


            <p className="mt-3 max-w-xl text-slate-600">

              {pricePreview.description}

            </p>


          </div>



          {/* Right */}

          <div className="text-center lg:text-right">


            <p className="text-sm text-slate-500">
              Starting From
            </p>


            <div className="mt-2 flex items-baseline justify-center gap-3 lg:justify-end">

              {(pricePreview.originalPrice || pricePreview.actualPrice) && (
                <span className="text-2xl font-semibold text-slate-400 line-through">
                  ₹{pricePreview.originalPrice || pricePreview.actualPrice}
                </span>
              )}

              <p className="text-5xl font-extrabold text-sky-600">

                ₹{pricePreview.price}

              </p>

            </div>


            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-end">
              <TrackingLink
                href={pricePreview.priceUrl}
                tracking="test-price-preview-view-and-book"
                className="inline-flex items-center rounded-xl bg-sky-600 px-6 py-3 font-semibold text-white transition hover:bg-sky-700"
              >

                View Price & Book

                <FiArrowRight className="ml-2" />

              </TrackingLink>

              {pricePreview.secondaryPriceUrl && (
                <TrackingLink
                  href={pricePreview.secondaryPriceUrl}
                  tracking="test-price-preview-secondary-price"
                  className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:border-sky-600 hover:text-sky-600"
                >
                  {pricePreview.secondaryPriceLabel || "Compare Test Price"}
                  <FiArrowRight className="ml-2" />
                </TrackingLink>
              )}
            </div>


          </div>


        </div>


      </div>

    </section>
  );
}