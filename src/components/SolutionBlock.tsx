type SolutionCardProps = {
  title: string;
  description: string;
  modules: string[];
};

function SolutionBlock({ title, description, modules }: SolutionCardProps) {
  return (
    <div className="
      relative
      bg-white
      rounded-2xl
      border border-[#E9E2F2]
      p-7
      shadow-[0_10px_30px_rgba(0,0,0,0.06)]
      hover:shadow-[0_30px_60px_rgba(0,0,0,0.12)]
      transition
    ">

      {/* Accent Strip */}
      <div className="
        absolute
        top-0
        left-0
        h-full
        w-1
        rounded-l-2xl
        bg-[#7F3FBF]
      " />

      {/* Content */}
      <div className="pl-4 flex flex-col h-full">

        <h3 className="text-lg font-semibold text-[#4B2142] mb-3">
          {title}
        </h3>

        <p className="text-sm text-[#7F3FBF] leading-relaxed mb-6">
          {description}
        </p>

        {/* Footer */}
        <div className="mt-auto pt-4 border-t border-[#E9E2F2]">
          <p className="text-xs font-semibold text-[#4B2142] mb-2">
            Modules Used
          </p>

          <div className="flex flex-wrap gap-2">
            {modules.map((module, index) => (
              <span
                key={index}
                className="
                  text-xs
                  px-3
                  py-1
                  rounded-full
                  bg-[#E9E2F2]
                  text-[#4B2142]
                "
              >
                {module}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default SolutionBlock;
