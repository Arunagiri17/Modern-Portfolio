import { workExperience } from "@/data";
import React from "react";
import { Button } from "./UI/Moving-Borders";
import { FaCalendarAlt } from "react-icons/fa";

const Experience = () => {
  return (
    <section className="py-12 md:py-20 relative z-10" id="experience">
      <div className="text-center mb-12">
        <h2 className="heading">
          Professional <span className="text-purple">Experience &amp; Education</span>
        </h2>
        <p className="text-body text-sm md:text-base max-w-2xl mx-auto mt-3">
          Where I have built backend systems, web apps and automated cloud deployments.
        </p>
      </div>

      <div className="w-full mt-8 grid lg:grid-cols-2 grid-cols-1 gap-8 max-w-6xl mx-auto">
        {workExperience.map((card) => (
          <Button
            key={card.id}
            duration={Math.floor(Math.random() * 10000) + 12000}
            borderRadius="1.75rem"
            className="flex-1 text-ink border-line bg-gradient-to-br from-surface to-surface-tint"
          >
            <div className="flex flex-col p-6 md:p-8 w-full text-left">
              {/* Header: Company & Role */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-purple">
                    {card.company}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold text-ink mt-0.5">
                    {card.title}
                  </h3>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs text-body bg-surface-soft px-2.5 py-1 rounded-full border border-line shrink-0">
                  <FaCalendarAlt className="text-body text-[10px]" />
                  <span>{card.period}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-body text-sm md:text-base font-normal leading-relaxed mb-4">
                {card.desc}
              </p>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-line">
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