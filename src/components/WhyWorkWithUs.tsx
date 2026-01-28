import React, { useState } from "react";
import "./Hero.css"

const cards = [
  {
    title: "Founders launching a new business",
    desc: "",
  },
  {
    title: "SMEs upgrading from template-based sites",
    desc: "Teams ready for a full website revamp that improves speed, performance, structure, and SEO — not just visuals — and finally reflects the quality of their brand.",
  },
  {
    title: "Businesses done with broken integrations",
    desc: "",
  },
  {
    title: "Brands that want a long-term partner",
    desc: "",
  },
];

const DEFAULT_ACTIVE = 1; // second card

const WhyWorkWithUs: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(DEFAULT_ACTIVE);

  return (
    <section className="relative w-full bg-black py-32 overflow-hidden  -mt-15">
         <div className="absolute inset-0 hero-grid opacity-40" />


      {/* GRID BACKGROUND */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#2B2142_1px,transparent_1px),linear-gradient(to_bottom,#2B2142_1px,transparent_1px)] bg-[size:90px_90px] opacity-20" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* BADGE */}
        <div className="flex justify-center mb-6">
          <span className="px-4 py-2 text-sm font-medium bg-[#2B2142] text-white rounded-md">
            Why Work With Us
          </span>
        </div>

        {/* HEADING */}
        <h2 className="text-center text-4xl md:text-5xl font-extrabold text-white leading-tight max-w-4xl mx-auto">
          For Teams Who Want a{" "}
          <span className="text-[#7F3FBF]">Partner</span>, Not a Vendor
        </h2>

        {/* DESCRIPTION */}
        <p className="mt-8 text-center text-lg text-[#D8D7DA] max-w-4xl mx-auto leading-relaxed">
          We build high-performing, SEO-ready, custom websites backed by ongoing
          updates, integrations, analytics, and long-term support. Your website
          becomes an evolving asset, not a one-time project.
        </p>

        {/* CARDS */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
          {cards.map((card, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={index}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(DEFAULT_ACTIVE)}
                className={`
                  group
                  relative
                  border
                  transition-all
                  duration-300
                  ${
                    isActive
                      ? "border-[#7F3FBF] -translate-y-12"
                      : "border-[#2B2142] translate-y-0"
                  }
                `}
              >
                <div className="p-10 min-h-[360px] flex flex-col">
                  {/* ICON PLACEHOLDER */}
                  <div className="mb-8 text-[#7F3FBF] text-3xl">
                    ⬤
                  </div>

                  <h3 className="text-xl font-bold text-white leading-snug mb-6">
                    {card.title}
                  </h3>

                  {card.desc && (
                    <p className="text-[#D8D7DA] leading-relaxed">
                      {card.desc}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyWorkWithUs;
