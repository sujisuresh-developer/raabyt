import Header from "../components/Header";
import "./LandingPage.css";
import logo from "../assets/Favicon - icon@2x.png";
import Footer from "../components/Footer";

function LandingPage() {
  return (
    <>
      <Header />

      {/* HERO */}
      <section className="
        min-h-screen
        flex
        items-center
        bg-gradient-to-b
        from-[#4B2142]
        via-[#7F3FBF]
        via-[#E9E2F2]
        to-[#D8D7DA]
        px-6
        sm:px-10
      ">
        <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-16">

          {/* LEFT */}
          <div className="max-w-xl text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl font-semibold text-white mb-4">
              Enterprise Software
            </h1>

            <p className="text-lg text-[#4B2142] mb-6">
              Built for Control, Scale, and Clarity
            </p>

            <button className="px-6 py-2 rounded-full bg-[#4B2142] text-white text-sm">
              Read More
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <img
            src="https://www.princedubey.com/abstract-liquid-glass-transparent-ribbon.png"
            alt="Abstract glass"
            className="
              w-full
              max-w-[420px]
              sm:max-w-[480px]
              lg:max-w-[520px]
              rotate-float
            "
          />
        </div>
      </section>

      {/* PRODUCTS INTRO */}
      <section className="bg-[#E9E2F2] py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-20">

          <p className="max-w-md text-[#4B2142] text-lg">
            <span className="font-semibold">Raabyt</span> develops enterprise-grade
            software solutions that help organizations streamline operations,
            manage infrastructure, and scale with confidence.
          </p>

          <h2 className="text-4xl font-semibold text-[#4B2142]">
            Three Specialized Products. <br />
            <span className="text-[#7F3FBF]">One Enterprise Standard.</span>
          </h2>

          <p className="max-w-md ml-auto text-[#7F3FBF] text-sm">
            Raabyt delivers focused software platforms designed to solve
            critical business challenges — without complexity.
          </p>

          {/* ERP FEATURE */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs tracking-widest text-[#7F3FBF] mb-4">
                PRODUCTS OVERVIEW
              </p>

              <h3 className="text-2xl font-semibold text-[#4B2142] mb-4">
                Raabyt ERP
              </h3>

              <p className="text-[#4B2142] max-w-sm">
                Unify operations. Improve visibility. Drive efficiency.
              </p>
            </div>

            <img
              src="https://img.freepik.com/premium-photo/data-analysis-business-finance-concept-uds_31965-352454.jpg"
              alt="Raabyt ERP"
              className="
                w-full
                rounded-tl-[3rem]
                rounded-br-xl
                shadow-[0_20px_60px_rgba(0,0,0,0.12)]
              "
            />
          </div>

          {/* OTHER PRODUCTS */}
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <img
                src="https://5.imimg.com/data5/SELLER/Default/2023/12/369122801/CX/FR/MH/181526573/digital-signage-led-display.png"
                className="rounded-xl mb-4"
              />
              <h4 className="font-semibold text-[#4B2142]">Raabyt EYE</h4>
              <p className="text-sm text-[#7F3FBF]">
                Centralized Control for Visual Communication
              </p>
            </div>

            <div>
              <img
                src="https://www.cnttech.org/wp-content/uploads/2025/08/Untitled-design-3.jpg"
                className="rounded-xl mb-4"
              />
              <h4 className="font-semibold text-[#4B2142]">Raabyt UFM</h4>
              <p className="text-sm text-[#7F3FBF]">
                Complete Fleet & Operations Visibility
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ENTERPRISE TRUST */}
      <section className="bg-white py-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-24">

          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-3xl font-semibold text-[#4B2142] mb-6">
                Ready to experience enterprise software without compromise?
              </h2>
              <button className="px-5 py-2 rounded-full bg-[#7F3FBF] text-white text-sm">
                Book a Demo
              </button>
            </div>

            <p className="text-sm text-[#7F3FBF] max-w-xs lg:ml-auto">
              Purpose-built software for enterprises that demand reliability,
              security, and scalability.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h3 className="text-2xl font-bold text-[#4B2142] mb-4">
                Built for Enterprise <br /> Expectations
              </h3>

              <ul className="space-y-3 text-sm text-[#4B2142] mb-6">
                <li>• Modular & scalable architecture</li>
                <li>• Secure by design</li>
                <li>• Industry-aligned workflows</li>
                <li>• Dedicated onboarding</li>
              </ul>

              <p className="text-sm text-[#4B2142] max-w-md">
                Raabyt focuses on real operational needs — delivering systems
                that evolve with businesses.
              </p>
            </div>

            <div className="flex justify-center lg:justify-end">
              <img
                src={logo}
                className="logo-animate w-48 sm:w-60 lg:w-[420px] -mt-35 "
              />
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section className=" -mt-50 
        min-h-screen
        flex
        items-center
        bg-gradient-to-b
        from-[#E9E2F2]
        via-[#7F3FBF]
        to-[#4B2142]
        px-5
        sm:px-10
      ">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 w-full">

          <div className="text-white">
            <p className="text-xs tracking-widest mb-6 text-[#FF3EA5] font-bold">
              CONTACT US
            </p>

            <h2 className="text-4xl font-semibold mb-6">
              Let’s Build the Right Enterprise Solution
            </h2>

            <p className="text-sm max-w-md">
              Tell us about your business and we’ll help you design
              the right enterprise system.
            </p>
          </div>

          <form className="bg-white/10 backdrop-blur-md rounded-2xl p-8 space-y-4">
            {["First Name", "Last Name", "Work Email", "Company Name", "Phone"].map((p) => (
              <input
                key={p}
                placeholder={p}
                className="w-full px-4 py-3 rounded-md bg-transparent border border-white/40 text-white placeholder-white/70"
              />
            ))}

            <select className="w-full px-4 py-3 rounded-md bg-transparent border border-white/40 text-white">
              <option className="text-black">Select Product</option>
              <option className="text-black">Raabyt ERP</option>
              <option className="text-black">Raabyt EYE</option>
              <option className="text-black">Raabyt UFM</option>
            </select>

            <button className="w-full py-3 rounded-md bg-[#FF3EA5] text-white">
              Book a Demo
            </button>
          </form>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default LandingPage;
