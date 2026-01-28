import React from "react";
import logo from "../assets/Wordmark@2x.png";

const Footer: React.FC = () => {
  return (
    <footer className="relative w-full bg-black pt-24 pb-16 overflow-hidden">

      {/* GRID BACKGROUND */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#2B2142_1px,transparent_1px),linear-gradient(to_bottom,#2B2142_1px,transparent_1px)] bg-[size:80px_80px] opacity-20" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* TOP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">

          {/* BRAND */}
          <div>
            <img src={logo} alt="Brand Logo" className="h-30 mb-6 -mt-10" />
            <p className="text-[#D8D7DA] leading-relaxed max-w-sm">
              Custom website development on subscription. Designed,
              launched, and optimized for long-term performance.
            </p>
          </div>

          {/* NAVIGATION */}
          <div>
            <h4 className="text-[#7F3FBF] font-semibold mb-6">
              Navigation
            </h4>
            <ul className="space-y-4 text-[#D8D7DA]">
              <li><a href="#about" className="hover:text-white">About</a></li>
              <li><a href="#waas" className="hover:text-white">What is WaaS</a></li>
              <li><a href="#whyus" className="hover:text-white">Why Us</a></li>
              <li><a href="#partner" className="hover:text-white">Partner With Us</a></li>
              <li><a href="#blogs" className="hover:text-white">Blogs</a></li>
              <li><a href="#contact" className="hover:text-white">Contact Us</a></li>
            </ul>
          </div>

          {/* PLATFORMS */}
          <div>
            <h4 className="text-[#7F3FBF] font-semibold mb-6">
              Platforms
            </h4>
            <ul className="space-y-4 text-[#D8D7DA]">
              <li>Wix</li>
              <li>Framer</li>
              <li>Shopify</li>
              <li>Webflow</li>
              <li>WordPress</li>
              <li>WooCommerce</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-[#7F3FBF] font-semibold mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4 text-[#D8D7DA] leading-relaxed">
              <li>
                Office No. 208–41, Aieera,<br />
                Raabyt, Dubai, UAE
              </li>
              <li>+971 58 575 0034</li>
              <li>contact@yourdomain.com</li>
            </ul>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-14 border-t border-[#2B2142]" />

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          <p className="text-[#D8D7DA] text-sm">
            © {new Date().getFullYear()} Your Brand. All rights reserved.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4">
            {["f", "i", "in"].map((icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-lg bg-[#7F3FBF] text-white flex items-center justify-center hover:opacity-90 transition"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
