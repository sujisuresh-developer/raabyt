import React from "react";

const services = [
  {
    title: "Digital Marketing",
    desc: "Grow your business by reaching the right audience with the right content on the right platform.",
  },
  {
    title: "Website Design & Development",
    desc: "We build custom, scalable websites that attract customers and establish trust in your industry.",
  },
  {
    title: "Digital Campaigns & Lead Generation",
    desc: "Generate high-quality leads with structured, data-driven campaigns across channels.",
  },
  {
    title: "SEO & Performance Optimization",
    desc: "Improve visibility, rankings, and performance with SEO-ready, optimized web solutions.",
  },
  {
    title: "Custom Web Applications",
    desc: "Tailored dashboards, portals, and systems built exactly for your business needs.",
  },
  {
    title: "Maintenance & Support",
    desc: "Reliable long-term support, updates, and monitoring to keep your systems running smoothly.",
  },
];

const Services: React.FC = () => {
  return (
    <section className="w-full bg-black py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION TITLE */}
        <h2 className="text-center text-white text-4xl md:text-5xl font-extrabold mb-16">
          What We Provide
        </h2>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
  <div
    key={index}
    className="
      group
      relative
      border border-[#2B2142]
      rounded-2xl
      p-8
      transition-all
      duration-300
      hover:bg-[#2B2142]
    "
  >
    <h3
      className="
        text-[#7F3FBF]
        text-xl
        font-bold
        mb-4
        transition
        group-hover:text-[#E9E2F2]
      "
    >
      {service.title}
    </h3>

    <p
      className="
        text-[#D8D7DA]
        leading-relaxed
        transition
        group-hover:text-white
      "
    >
      {service.desc}
    </p>

    {/* FOOTER */}
    <div className="mt-10 flex items-center justify-between">
      {/* Speak Button */}
      <button
        className="
          px-6
          py-2.5
          rounded-full
          border
          border-[#7F3FBF]
          text-white
          transition
          group-hover:bg-[#7F3FBF]
        "
      >
        Speak to Us
      </button>

      {/* ROUND ARROW */}
      <a
        href={`/services/${index}`}
        className="
          w-12
          h-12
          rounded-full
          border
          border-[#7F3FBF]
          flex
          items-center
          justify-center
          text-white
          transition
          group-hover:bg-[#7F3FBF]
        "
      >
        →
      </a>
    </div>
  </div>
))}

        </div>

      </div>
    </section>
  );
};

export default Services;
