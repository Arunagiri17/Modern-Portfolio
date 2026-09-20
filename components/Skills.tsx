"use client";

import React from "react";
import { InfiniteMovingCards } from "./UI/InfiniteMovingCards";
import { skills, skillsCategories } from "@/data";
import { FaTools, FaCheck } from "react-icons/fa";

const Skills = () => {
  return (
    <section className="py-20 relative z-10" id="skills">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-purple/40 bg-purple/10 text-purple text-xs font-semibold uppercase tracking-wider mb-3">
          <FaTools className="text-sm" /> Technical Toolchain
        </div>
        <h1 className="heading">
          Technical Skills &amp; <span className="text-purple">Competencies</span>
        </h1>
        <p className="text-white-200 text-sm md:text-base max-w-2xl mx-auto mt-3">
          A blend of modern cloud infrastructure engineering, automation tooling, and full-stack software development expertise.
        </p>
      </div>

      {/* Infinite Marquee for quick visual impact */}
      <div className="mb-14">
        <InfiniteMovingCards items={skills} speed="normal" />
      </div>

      {/* Structured Category Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {skillsCategories.map((cat, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl bg-gradient-to-b from-[#0e1233] to-[#06091e] border border-white/[0.08] hover:border-purple/40 transition-all shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-white/[0.08]">
                <h3 className="font-bold text-base text-white">{cat.category}</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple px-2 py-0.5 rounded bg-purple/10 border border-purple/20">
                  Domain
                </span>
              </div>

              <div className="space-y-3.5">
                {cat.items.map((skill, sIdx) => (
                  <div key={sIdx} className="group">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold text-neutral-200 group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-[10px] font-medium text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                        {skill.level}
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-400 leading-tight">
                      {skill.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
