"use client";

import React from "react";
import { certificationData } from "@/data";
import { FaAward, FaCheckCircle, FaExternalLinkAlt, FaShieldAlt } from "react-icons/fa";
import { SiAmazonaws } from "react-icons/si";
import { motion } from "framer-motion";

const Certification = () => {
  return (
    <section className="py-20 relative z-10" id="certification">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-300 text-xs md:text-sm font-medium uppercase tracking-wider mb-4">
          <FaAward className="text-amber-400 text-base" />
          Industry Validated Credential
        </div>
        <h2 className="heading">
          AWS Certified <span className="text-purple">Solutions Architect</span>
        </h2>
        <p className="text-white-200 text-sm md:text-base max-w-2xl mx-auto mt-3">
          Validated architectural mastery in building resilient, secure, scalable, and cost-optimized distributed systems on Amazon Web Services.
        </p>
      </div>

      <div className="max-w-6xl mx-auto bg-gradient-to-b from-[#0b0f2a] to-[#04071d] border border-white/[0.12] rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-purple/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Badge & Certification Info */}
          <div className="lg:col-span-4 flex flex-col items-center text-center p-6 rounded-2xl bg-black/40 border border-white/[0.08]">
            <div className="relative mb-5 group">
              <div className="w-36 h-36 md:w-44 md:h-44 rounded-2xl bg-[#14193d] border-2 border-amber-400/40 flex items-center justify-center p-4 shadow-[0_0_35px_rgba(245,158,11,0.25)] transition-transform duration-300 group-hover:scale-105">
                <div className="flex flex-col items-center justify-center">
                  <SiAmazonaws className="text-5xl md:text-6xl text-[#FF9900] mb-2" />
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-300 text-center">
                    Solutions Architect
                  </span>
                  <span className="text-[10px] text-gray-300 uppercase tracking-widest font-semibold">
                    Associate
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-black text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
                <FaCheckCircle className="text-[10px]" /> Verified
              </div>
            </div>

            <h3 className="text-lg md:text-xl font-bold text-white mb-1">
              AWS Certified Solutions Architect
            </h3>
            <p className="text-xs text-amber-400 font-semibold mb-3">
              Associate Level (SAA-C03)
            </p>
            <p className="text-xs text-neutral-300 mb-6 leading-relaxed">
              Issued by Amazon Web Services • Demonstrating comprehensive design proficiency across AWS core compute, storage, networking, security, and database infrastructure.
            </p>

            <a
              href="https://www.credly.com/badges/eeaa183f-8132-4987-ae4d-97039dd3fb82/public_url"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 transition-colors w-full justify-center"
            >
              Verify Credential <FaExternalLinkAlt className="text-[10px]" />
            </a>
          </div>

          {/* Core Competencies & Pillars */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-purple mb-3">
                Key Validated Architecture Pillars
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {certificationData.pillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-black/30 border border-white/[0.08] hover:border-purple/40 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-2 h-2 rounded-full bg-amber-400" />
                      <h5 className="font-semibold text-sm text-white">{pillar.title}</h5>
                    </div>
                    <p className="text-xs text-neutral-300 leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-purple mb-3">
                Technical Proficiencies Validated
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {certificationData.skillsValidated.map((skill, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-neutral-200">
                    <FaCheckCircle className="text-emerald-400 mt-0.5 shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-purple/10 border border-purple/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-neutral-200">
                <span className="font-semibold text-white">Full-Stack + Cloud Advantage: </span>
                Combines real software engineering skills (FastAPI, React, SQL) with architectural rigor to build self-healing, automated cloud platforms.
              </div>
              <a
                href="#projects"
                className="whitespace-nowrap px-4 py-2 text-xs font-semibold rounded-lg bg-purple text-white hover:bg-purple/80 transition-colors"
              >
                View Cloud Projects
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certification;
