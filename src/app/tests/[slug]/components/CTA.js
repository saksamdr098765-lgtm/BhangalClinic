import TrackingLink from "@/app/components/TrackingLink";
import TrackedPhoneLink from "@/app/components/TrackedPhoneLink";
import {
  FiArrowRight,
  FiPhone,
  FiCheckCircle,
} from "react-icons/fi";

export default function CTA({ cta }) {
  return (
    <section className="py-16 lg:py-24">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">


        <div className="overflow-hidden rounded-[32px] bg-gradient-to-r from-sky-600 to-cyan-600 p-8 text-white shadow-2xl lg:p-14">


          <div className="grid items-center gap-10 lg:grid-cols-2">


            {/* Left */}

            <div>

              <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
                Book Your Test Today
              </span>


              <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">

                {cta.title}

              </h2>


              <p className="mt-5 max-w-xl text-lg text-sky-100">

                {cta.description}

              </p>



              <div className="mt-8 space-y-3">

                {cta.highlights.map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >

                    <FiCheckCircle />

                    <span>
                      {item}
                    </span>

                  </div>

                ))}

              </div>


            </div>



            {/* Right */}

            <div className="rounded-3xl bg-white p-8 text-slate-900 shadow-xl">


              <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">
                Starting From
              </p>


              <div className="mt-3 flex items-baseline gap-3">

                {(cta.originalPrice || cta.actualPrice) && (
                  <span className="text-2xl font-semibold text-slate-400 line-through">
                    ₹{cta.originalPrice || cta.actualPrice}
                  </span>
                )}

                <p className="text-5xl font-extrabold text-sky-600">

                  ₹{cta.price}

                </p>

              </div>


              <p className="mt-3 text-slate-600">

                {cta.priceText}

              </p>



              <TrackingLink
                href={cta.bookingUrl}
                tracking="test-cta-book-now"
                className="mt-8 flex items-center justify-center rounded-xl bg-sky-600 px-6 py-4 font-semibold text-white transition hover:bg-sky-700"
              >

                {cta.buttonText}

                <FiArrowRight className="ml-2" />

              </TrackingLink>



              <TrackedPhoneLink
                location="test-cta-phone-call"
                className="mt-4 flex items-center justify-center rounded-xl border border-slate-300 px-6 py-4 font-semibold transition hover:border-sky-600 hover:text-sky-600"
              >

                <FiPhone className="mr-2" />

                Call Now

              </TrackedPhoneLink>


            </div>


          </div>


        </div>


      </div>


    </section>
  );
}