import ThunderBackground from "@/components/pages/ThunderBackground";
import Link from "next/link";

const HomePage = () => {
  return (
    <div className="relative">
      <ThunderBackground />

      <section
        className="
          relative z-10 min-h-screen
          flex items-center justify-center
          overflow-hidden
          bg-base-300
        "
      >
        {/* CONTENT WRAPPER */}
        <div className="relative inline-flex flex-col items-center gap-6">
          
          {/* SVG BACKGROUND (ONLY FOR TEXT AREA) */}
          <div
            className="
              absolute -inset-96
              bg-[url('/shape2.svg')]
              bg-no-repeat
              bg-center
              bg-contain
              opacity-25
              z-0
              pointer-events-none
            "
          />

          {/* CONTENT */}
          <h1 className="relative z-10 text-5xl font-bold text-center">
            Powering the Future 
          </h1>

          <Link href='stations' className="relative z-10 btn btn-outline btn-secondary">
            Search Stations
          </Link>

        </div>
      </section>
    </div>
  );
};

export default HomePage;
