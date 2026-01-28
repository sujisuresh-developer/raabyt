import React from "react";

const tools = [
  {
    name: "Dart",
    icon: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Dart-logo.png",
    link: "https://dart.dev",
  },
  {
    name: "DigitalOcean",
    icon: "https://upload.wikimedia.org/wikipedia/commons/f/ff/DigitalOcean_logo.svg",
    link: "https://www.digitalocean.com",
  },
  {
    name: "Figma",
    icon: "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg",
    link: "https://www.figma.com",
  },
  {
    name: "Flutter",
    icon: "https://upload.wikimedia.org/wikipedia/commons/1/17/Google-flutter-logo.png",
    link: "https://flutter.dev",
  },
  {
    name: "Gemini AI",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTispX3rWRtnQL4pJFofRo8iP9j9tm5ZIC2g&s",
    link: "https://ai.google.dev",
  },
  {
    name: "GitHub",
    icon: "https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg",
    link: "https://github.com",
  },
  {
    name: "Google Cloud",
    icon: "https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg",
    link: "https://cloud.google.com",
  },
  {
    name: "HTML5",
    icon: "https://upload.wikimedia.org/wikipedia/commons/3/38/HTML5_Badge.svg",
    link: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  },
];

const Technology: React.FC = () => {
  return (
    <section className="w-full bg-[#E9E2F2] py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* TOP LABEL */}
        <p className="text-center text-3xl tracking-widest  font-bold text-[#7F3FBF] mb-4">
          TECHNOLOGY
        </p>

        {/* HEADING */}
        <h2 className="text-center text-4xl md:text-5xl font-extrabold text-[#2B2142]">
          We utilize the best technologies and tools
        </h2>

        {/* DESCRIPTION */}
        <p className="mt-6 text-center max-w-4xl mx-auto text-lg leading-relaxed text-[#2B2142] opacity-80">
          Our expertise is in modern technology, design, and user experience /
          user interface. We believe effective design starts with understanding
          the best tools and technologies to build impactful solutions.
        </p>
      </div>

      {/* AUTO SCROLL */}
      <div className="mt-20 relative">
        <div className="tech-marquee flex gap-10 items-center">
          {[...tools, ...tools].map((tool, index) => (
            <a
              key={index}
              href={tool.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={tool.name}
              className="
                w-32
                h-24
                bg-white
                rounded-xl
                flex
                items-center
                justify-center
                shadow-sm
                flex-shrink-0
                transition
                hover:scale-105
              "
            >
              <img
                src={tool.icon}
                alt={tool.name}
                className="h-12 w-auto object-contain"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technology;
