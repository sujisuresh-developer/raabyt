import React from "react";
import { ChevronDown } from "lucide-react";
import mark from "../assets/Wordmark@2x.png";

const Header: React.FC = () => {
  return (
    <header className="relative w-full bg-[#E9E2F2] border-b border-[#D8D7DA] overflow-visible">



      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

      
      
{/* LOGO */}
{/* LOGO / WATERMARK */}
{/* LOGO ANCHOR */}
<div className="relative flex items-center w-32 h-full">
  <img
    src={mark}
    alt="Brand Mark"
    className="
      absolute
      left-0
      top-1/2
      -translate-y-1/2
      w-[200px]
      max-w-none
      object-contain
      z-50
      pointer-events-none
    "
  />
</div>





        {/* NAV LINKS */}
        <nav className="hidden md:flex items-center gap-10 text-[#2B2142] font-medium">
          <a href="#about" className="hover:text-[#7F3FBF] transition">
            About Us
          </a>

          {/* SERVICES DROPDOWN */}
          <div className="relative group cursor-pointer">
            <div className="flex items-center gap-1 hover:text-[#7F3FBF] transition">
              Services <ChevronDown size={16} />
            </div>

            
          </div>

          <a href="#works" className="hover:text-[#7F3FBF] transition">
            Works
          </a>

          <a href="#blogs" className="hover:text-[#7F3FBF] transition">
            Blogs
          </a>

          <a href="#career" className="hover:text-[#7F3FBF] transition">
            Career
          </a>
        </nav>

        {/* CTA BUTTON */}
        <a
          href="#contact"
          className="hidden md:inline-block px-6 py-3 bg-[#2B2142] text-white font-semibold rounded-md hover:opacity-90 transition"
        >
          Contact Us
        </a>
      </div>
    </header>
  );
};

export default Header;
