import Header from "../components/Header";
import ModuleBlock from "../pages/ModuleBlock";

function ModulesPage() {
  return (
    <>
      <Header />

      {/* MODULES SECTION WITH UNIQUE BACKGROUND */}
      <section className="relative overflow-hidden py-32">

        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#E9E2F2] via-[#7F3FBF]/50 to-white" />

        {/* Vertical lines*/}
        <div className="absolute inset-0 grid grid-cols-6">
          <div className="bg-white/15" />
          <div className="bg-transparent" />
          <div className="bg-white/15" />
          <div className="bg-transparent" />
          <div className="bg-white/10" />
          <div className="bg-transparent" />
        </div>

        {/* CONTENT */}
        <div className="relative max-w-7xl mx-auto px-10 space-y-28">

          {/* SECTION TITLE */}
          <div className="max-w-3xl">
            <h1 className="text-5xl font-semibold text-[#4B2142] mb-6">
              Enterprise Modules Built to Scale
            </h1>

            <p className="text-lg text-[#4B2142]/80">
              Raabyt delivers modular enterprise software designed to support
              complex operations, improve visibility, and evolve as
              organizations grow.
            </p>
          </div>

          {/* MODULE BLOCKS */}
          <ModuleBlock
            title="Raabyt ERP"
            description="A unified enterprise resource planning module that centralizes
            core business processes and provides real-time operational clarity."
            points={[
              "Finance & accounting management",
              "Inventory & supply chain control",
              "HR & workforce management",
              "Procurement & vendor workflows",
              "Reporting & analytics",
            ]}
          />

          <ModuleBlock
            title="Raabyt EYE"
            description="A centralized visual communication and monitoring module built
            for managing enterprise-wide digital displays and messaging."
            points={[
              "Centralized display control",
              "Dynamic content scheduling",
              "Remote monitoring & updates",
              "Brand-consistent communication",
              "Operational visibility",
            ]}
          />

          <ModuleBlock
            title="Raabyt UFM"
            description="A fleet and field operations module designed to track, monitor,
            and optimize distributed assets and teams."
            points={[
              "Fleet tracking & monitoring",
              "Operational performance insights",
              "Asset utilization visibility",
              "Alerts & compliance monitoring",
              "Centralized operations overview",
            ]}
          />

        </div>
      </section>
    </>
  );
}

export default ModulesPage;
