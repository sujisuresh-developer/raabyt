
import React from "react";
import rightIcon from "../assets/Favicon - icon@2x.png";

const AbstractIcon: React.FC = () => {
  return (
    <section className="w-full bg-black py-32 overflow-hidden mt-0 ">
      <div className="max-w-7xl mx-auto px-6 ">

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-20">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-white text-5xl md:text-6xl font-extrabold leading-tight mb-8 -mt-45">
              We're a Leading Digital<br />
              Growth Agency
            </h2>

            <p className="text-[#D8D7DA] max-w-xl leading-relaxed">
              We build high-performing, SEO-ready, custom digital experiences
              focused on long-term growth and clarity.
            </p>
            <p className="text-[#D8D7DA] max-w-xl leading-relaxed mt-2">
                Using a strategy-first approach that's designed for business growth, we provide a range of digital marketing services (website design & development, Search Engine Optimization (SEO), Social Media (community management, social media strategy), and Content Marketing (graphic design, photography, videography and content creation in multiple languages).
            </p>
            <p className="text-[#D8D7DA] max-w-xl leading-relaxed mt-2">
                In addition to this, as a leading HubSpot partner, we integrate our marketing activities to CRM, Sales and Customer Service strategies that allows us to provide fully cohesive, growth marketing and sales strategies for our clients.
            </p>
            <p className="text-[#D8D7DA] max-w-xl leading-relaxed mt-2">
                That's why our clients have trusted us and why you should too.
            </p>
          </div>

          {/* RIGHT ICON */}
          <div className="relative flex justify-center lg:justify-end">
            <img
              src={rightIcon}
              alt="Brand Abstract Icon"
              className="
                w-[260px]
                md:w-[360px]
                lg:w-[480px]
                xl:w-[520px]
                opacity-90
                select-none
                pointer-events-none
                animate-[float_3s_ease-in-out_infinite]

              "
            />
          </div>

        </div>

      </div>
    </section>
  );
};

export default AbstractIcon;
