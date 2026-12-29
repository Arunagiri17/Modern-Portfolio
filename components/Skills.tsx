"use client";

import React from "react";
import { InfiniteMovingCards } from "./UI/InfiniteMovingCards";
import { skills, skillsCategories } from "@/data";

const Skills = () => {
  return (
    <section className="py-12 md:py-20 relative z-10" id="skills">
      <div className="text-center mb-12">
        <h2 className="heading">
          Technical <span className="text-purple">Skills</span>
        </h2>
        <p className="text-body text-sm md:text-base max-w-2xl mx-auto mt-3">
          What I use to build, ship and run applications.
        </p>
      </div>

      {/* Infinite Marquee for quick visual impact */}
      <div className="mb-14">
        <InfiniteMovingCards items={skills} speed="normal" />
      </div>

      {/* Structured Category Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {skillsCategories.map((cat, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl bg-gradient-to-b from-surface to-surface-tint border border-line hover:border-purple/40 transition-all shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-line">
                <h3 className="font-bold text-lg text-ink">{cat.category}</h3>
              </div>

              <div className="space-y-3.5">
                {cat.items.map((skill, sIdx) => (
                  <div key={sIdx} className="group">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-body-strong group-hover:text-ink transition-colors">
                        {skill.name}
                      </span>
                    </div>
                    <p className="text-sm text-body leading-relaxed">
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
