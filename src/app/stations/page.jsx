import React from "react";
import EVMapClient from "@/components/maps/EVMapClient";

const Stations = () => {
  return (
    <>
      {/* HEADER */}
      <section
        className="
          relative
          flex flex-col items-center justify-center
          text-center
          p-4
          bg-linear-to-br
          from-slate-950
          via-blue-900
          to-indigo-900
          text-white
        "
      >
        <div className="absolute inset-0 bg-black/30 z-0" />

        <div className="relative z-10 max-w-3xl space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold tracking-wide">
            Welcome to Central Hub Stations 
          </h1>

          <p className="text-base md:text-lg text-blue-200">
            Find your nearest EV charging stations quickly and easily
          </p>
        </div>
      </section>

      {/* MAP (Client only) */}
      <EVMapClient />
    </>
  );
};

export default Stations;
