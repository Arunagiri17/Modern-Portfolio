import { workExperience } from "@/data";
import React from "react";
import { Button } from "./UI/Moving-Borders";
import { FaBriefcase, FaCalendarAlt, FaCheckCircle } from "react-icons/fa";

const Experience = () => {
  return (
    <section className="py-20 relative z-10" id="experience">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-purple/40 bg-purple/10 text-purple text-xs font-semibold uppercase tracking-wider mb-3">
          <FaBriefcase className="text-sm" /> Career Trajectory
        </div>
        <h1 className="heading">
          Professional <span className="text-purple">Experience &amp; Foundation</span>
        </h1>
        <p className="text-white-200 text-sm md:text-base max-w-2xl mx-auto mt-3">
          Demonstrated track record of delivering resilient backend systems, modern web apps, and automated cloud deployments.
        </p>
      </div>

      <div className="w-full mt-8 grid lg:grid-cols-2 grid-cols-1 gap-8 max-w-6xl mx-auto">
        {workExperience.map((card) => (
          <Button
            key={card.id}
            duration={Math.floor(Math.random() * 10000) + 12000}
            borderRadius="1.75rem"
            className="flex-1 text-white border-neutral-200 dark:border-slate-800 bg-gradient-to-br from-[#070b24] to-[#040618]"
          >
            <div className="flex flex-col p-6 md:p-8 w-full text-left">
              {/* Header: Company & Role */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-purple">
                    {card.company}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold text-white mt-0.5">
                    {card.title}
                  </h3>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs text-neutral-400 bg-black/40 px-2.5 py-1 rounded-full border border-white/[0.08] shrink-0">
                  <FaCalendarAlt className="text-neutral-500 text-[10px]" />
                  <span>{card.period}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-neutral-300 text-xs md:text-sm font-normal leading-relaxed mb-4">
                {card.desc}
              </p>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-white/[0.08]">
                {card.skills?.map((skill: string, idx: number) => (
                  <span
                    key={idx}
                    className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-purple/10 text-purple border border-purple/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Button>
        ))}
      </div>
    </section>
  );
};

export default Experience;