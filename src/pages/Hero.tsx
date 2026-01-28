import React from "react";

import "../components/Hero.css"
import Header from "../components/Header";
import Stats from "../components/Stats";
import ProblemSlider from "../components/ProblemSlider";
import Services from "../components/Services";
import WhyWorkWithUs from "../components/WhyWorkWithUs";
import AbstractIcon from "../components/AbstractIcon";
import UpgradeCTA from "../components/UpgradeCTA";
import Footer from "../components/Footer";
import Technology from "../components/Technology";


const Hero: React.FC = () => {
  return (
    <>
    <Header/>
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      
      {/* GRID BACKGROUND */}
      <div className="absolute inset-0 hero-grid opacity-40" />

     

      {/* CONTENT */}
      <div className="relative z-10 text-center max-w-4xl px-6">
        <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight">
          Innovation & Expertise in <br />
          <span className="text-[#7F3FBF]">Crafting Your Success</span>
        </h1>

        <p className="mt-6 text-[#D8D7DA] text-lg md:text-xl">
          Building next-gen digital experiences with precision, performance,
          and purpose.
        </p>

        {/* BUTTONS */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-[#7F3FBF] text-white font-semibold rounded-lg hover:opacity-90 transition">
            Let’s Talk Business →
          </button>

          <button className="px-8 py-4 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-black transition">
            View Works
          </button>
        </div>
      </div>
    </section>
    <Stats/>
    <ProblemSlider/>
    <Services/>
    <WhyWorkWithUs/>
    <AbstractIcon/>
    <UpgradeCTA/>
    <Technology/>
    <Footer/>
    </>
  );
};

export default Hero;
