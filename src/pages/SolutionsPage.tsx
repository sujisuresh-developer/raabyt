import Header from "../components/Header";
import SolutionBlock from "../components/SolutionBlock";



function SolutionsPage() {
    return (
        <>
            <Header />

            {/* HERO */}
            <section className="bg-[#E9E2F2] py-24">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">
                    <h1 className="text-4xl sm:text-5xl font-semibold text-[#4B2142] mb-6">
                        Enterprise Solutions,
                        <br className="hidden sm:block" />
                        Designed to Perform
                    </h1>

                    <p className="max-w-2xl text-[#7F3FBF] text-base sm:text-lg">
                        Raabyt delivers focused solutions that address real operational
                        challenges across modern enterprises.
                    </p>
                </div>
            </section>

            {/* SOLUTION CARDS */}
            <section className="bg-[#7F3FBF]/25 py-28">
                <div className="max-w-7xl mx-auto px-6 sm:px-10">

                    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">

                        <SolutionBlock
                            title="Enterprise Operations Management"
                            description="Centralize finance, workforce, and operational workflows
              into a single, reliable enterprise system."
                            modules={["Raabyt ERP", "Raabyt UFM"]}
                        />

                        <SolutionBlock
                            title="Operations-Driven Businesses"
                            description="Standardize daily operations, reduce inefficiencies,
              and improve performance visibility."
                            modules={["Raabyt ERP", "Raabyt EYE"]}
                        />

                        <SolutionBlock
                            title="Multi-Location Organizations"
                            description="Maintain consistency and centralized control across
              distributed teams and locations."
                            modules={["Raabyt ERP", "Raabyt EYE", "Raabyt UFM"]}
                        />

                        <SolutionBlock
                            title="Scaling Organizations"
                            description="Adopt a modular platform that grows with your business
              without disruption or complexity."
                            modules={["Raabyt ERP (Core)"]}
                        />

                        <SolutionBlock
                            title="Asset & Fleet Visibility"
                            description="Gain real-time insight into assets and field operations
              through centralized monitoring."
                            modules={["Raabyt UFM"]}
                        />

                        <SolutionBlock
                            title="Enterprise Communication Control"
                            description="Manage enterprise-wide digital communication and
              monitoring from a single platform."
                            modules={["Raabyt EYE"]}
                        />

                    </div>

                </div>
            </section>
        </>
    );
}

export default SolutionsPage;
