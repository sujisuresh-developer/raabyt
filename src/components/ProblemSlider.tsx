import React, { useState } from "react";

const cards = [
  {
    title: "No Content or SEO",
    desc: "No more chasing writers. We handle content and on-page SEO from day one.",
  },
  {
    title: "Missing Key Features",
    desc: "Dashboards, portals, automations — whatever you need to grow, we build it.",
  },
  {
    title: "High Investment Costs",
    desc: "Avoid bloated tools and plugins. We build exactly what you need.",
  },
];

const CARD_WIDTH = 360;

const ProblemSlider: React.FC = () => {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => Math.max(i - 1, 0));
  const next = () => setIndex((i) => Math.min(i + 1, cards.length +1 ));

  return (
    <section className="w-full bg-[#E9E2F2] py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-5xl font-extrabold leading-tight text-[#2B2142]">
            Websites Should{" "}
            <span className="text-[#7F3FBF]">Solve Problems</span>, <br />
            Not Create Them
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-[#2B2142] max-w-xl">
            Most businesses struggle with websites that look good but don’t
            actually work for their operations. Slow delivery, limited
            features, and poor integrations end up costing time and money.
          </p>

          <p className="mt-6 text-lg leading-relaxed text-[#2B2142] max-w-xl">
            We fix that with clean, SEO-ready, custom-built websites that
            improve user experience and engagement.
          </p>
        </div>

        {/* RIGHT SLIDER */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex gap-8 transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${index * CARD_WIDTH}px)`,
              }}
            >
              {cards.map((card, i) => (
                <div
                  key={i}
                  className="min-w-[360px] bg-white rounded-2xl p-8 border border-[#D8D7DA] shadow-md"
                >
                  <h3 className="text-2xl font-bold text-[#2B2142] mb-4">
                    {card.title}
                  </h3>
                  <p className="text-[#2B2142] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ARROWS */}
          <div className="flex gap-6 mt-10">
            <button
              onClick={prev}
              disabled={index === 0}
              className="w-14 h-14 rounded-full bg-[#7F3FBF] text-white flex items-center justify-center disabled:opacity-40"
            >
              ←
            </button>

            <button
              onClick={next}
              disabled={index >= cards.length - 1}
              className="w-14 h-14 rounded-full bg-[#7F3FBF] text-white flex items-center justify-center disabled:opacity-40"
            >
              →
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ProblemSlider;
