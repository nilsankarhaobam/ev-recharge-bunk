"use client";

import dynamic from "next/dynamic";

const EVMap = dynamic(() => import("./EVMap"), {
  ssr: false,
});

export default function EVMapClient() {
  return (
    <section className="h-[70vh] w-full">
      <EVMap />
    </section>
  );
}
