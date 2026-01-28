import React from "react";

const Stats: React.FC = () => {
  return (
    <section className="w-full bg-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-4 text-center">

          {/* ITEM 1 */}
          <div className="flex flex-col items-center gap-4 md:border-r border-[#2B2142] py-10">
            <h2 className="text-[#7F3FBF] text-6xl font-extrabold">
              150+
            </h2>
            <p className="text-white text-lg font-medium">
              Brands
            </p>
          </div>

          {/* ITEM 2 */}
          <div className="flex flex-col items-center gap-4 md:border-r border-[#2B2142] py-10">
            <h2 className="text-[#7F3FBF] text-6xl font-extrabold">
              5+
            </h2>
            <p className="text-white text-lg font-medium">
              Branches
            </p>
          </div>

          {/* ITEM 3 */}
          <div className="flex flex-col items-center gap-4 md:border-r border-[#2B2142] py-10">
            <h2 className="text-[#7F3FBF] text-6xl font-extrabold">
              100+
            </h2>
            <p className="text-white text-lg font-medium">
              Employees
            </p>
          </div>

          {/* ITEM 4 */}
          <div className="flex flex-col items-center gap-4 py-10">
            <h2 className="text-[#7F3FBF] text-6xl font-extrabold">
              10+
            </h2>
            <p className="text-white text-lg font-medium">
              Awards
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Stats;
