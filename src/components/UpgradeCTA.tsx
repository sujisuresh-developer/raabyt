import React from "react";
import laptop from "../assets/lap.png"; // replace with your image

const UpgradeCTA: React.FC = () => {
  return (
    <section className="w-full bg-black py-24 -mt-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* CARD */}
        <div className="rounded-3xl bg-[#E9E2F2] p-12 md:p-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-[#2B2142]">
              Ready to Upgrade <br />
              From a Template to a{" "}
              <span className="text-[#7F3FBF]">Custom Website?</span>
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-[#2B2142] max-w-xl">
              Whether you're building from scratch or revamping an outdated
              site, we turn your idea into a high-performing digital experience,
              delivered in 8 weeks.
            </p>

            {/* BUTTONS */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="px-8 py-4 rounded-xl bg-[#7F3FBF] text-white font-semibold transition hover:opacity-90"
              >
                Book a Free 15-Minute Call
              </a>

              <a
                href="#audit"
                className="px-8 py-4 rounded-xl border border-[#2B2142] text-[#2B2142] font-semibold transition hover:bg-[#2B2142] hover:text-white"
              >
                Get a Free Website Audit
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center lg:justify-end">
            <img
              src={laptop}
              alt="Website Preview"
              className="
                w-[260px]
                md:w-[360px]
                lg:w-[460px]
                drop-shadow-2xl
                select-none
                pointer-events-none
              "
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default UpgradeCTA;
