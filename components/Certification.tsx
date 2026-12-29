import React from "react";
import { FaExternalLinkAlt } from "react-icons/fa";
import { SiAmazonaws } from "react-icons/si";
import { certificationData } from "@/data";

const Certification = () => (
  <section className="relative z-10 py-12" id="certification">
    <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 rounded-3xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 to-[#06091e] p-6 md:flex-row md:items-center md:p-8">
      <SiAmazonaws className="shrink-0 text-6xl text-[#FF9900]" aria-hidden />
      <div className="flex-1">
        <h2 className="text-xl font-bold text-white md:text-2xl">{certificationData.title}</h2>
        <p className="mt-1 text-sm text-neutral-300">
          {certificationData.issuer}, {certificationData.exam}. Covers {certificationData.covers}.
        </p>
      </div>
      <a
        href={certificationData.link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg border border-amber-500/50 px-5 text-sm font-semibold text-amber-200 transition-colors hover:bg-amber-500/20"
      >
        Verify on Credly <FaExternalLinkAlt className="text-xs" aria-hidden />
      </a>
    </div>
  </section>
);

export default Certification;
