"use client";

import { projects } from "@/data";
import React, { useState } from "react";
import { PinContainer } from "./UI/3d-pin";
import { FaLocationArrow, FaGithub, FaCheck, FaServer, FaGears } from "react-icons/fa6";
import { SiAmazonaws, SiTerraform, SiKubernetes, SiDocker, SiGithubactions, SiPrometheus, SiGrafana, SiPython, SiArgo, SiLinux, SiNextdotjs, SiTypescript, SiFastapi, SiPostgresql } from "react-icons/si";

// Map icon names to React Icon components
const renderTechIcon = (name: string) => {
  switch (name.toLowerCase()) {
    case "aws":
      return <SiAmazonaws className="text-[#FF9900]" title="Amazon Web Services" />;
    case "terraform":
      return <SiTerraform className="text-[#844FBA]" title="Terraform" />;
    case "kubernetes":
      return <SiKubernetes className="text-[#326CE5]" title="Kubernetes" />;
    case "docker":
      return <SiDocker className="text-[#2496ED]" title="Docker" />;
    case "github actions":
      return <SiGithubactions className="text-[#2088FF]" title="GitHub Actions" />;
    case "argocd":
      return <SiArgo className="text-[#EF7B4D]" title="ArgoCD" />;
    case "prometheus":
      return <SiPrometheus className="text-[#E6522C]" title="Prometheus" />;
    case "grafana":
      return <SiGrafana className="text-[#F46800]" title="Grafana" />;
    case "python":
      return <SiPython className="text-[#3776AB]" title="Python" />;
    case "linux":
      return <SiLinux className="text-[#FCC624]" title="Linux" />;
    case "next.js":
      return <SiNextdotjs className="text-white" title="Next.js" />;
    case "typescript":
      return <SiTypescript className="text-[#3178C6]" title="TypeScript" />;
    case "fastapi":
      return <SiFastapi className="text-[#009688]" title="FastAPI" />;
    case "postgresql":
      return <SiPostgresql className="text-[#4169E1]" title="PostgreSQL" />;
    default:
      return <FaServer className="text-purple" title={name} />;
  }
};

const RecentProjects = () => {
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  return (
    <section className="py-20 relative z-10" id="projects">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-purple/40 bg-purple/10 text-purple text-xs font-semibold uppercase tracking-wider mb-3">
          <FaGears className="text-sm" /> Projects
        </div>
        <h1 className="heading">
          <span className="text-purple">Full-Stack &amp; Cloud</span> Projects
        </h1>
        <p className="text-white-200 text-sm md:text-base max-w-2xl mx-auto mt-3">
          A live full-stack app on AWS, plus infrastructure, observability and disaster recovery projects. The code for each one is on GitHub.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center p-4 gap-x-16 gap-y-12 mt-10">
        {projects.map((project) => {
          const { id, title, des, img, category, architectureBadge, metrics, highlights, iconLists, link, live, screenshot, github } = project;
          return (
            <div
              key={id}
              className="lg:min-h-[35rem] h-[37rem] flex items-center justify-center sm:w-[570px] w-[90vw]"
            >
              <PinContainer title={architectureBadge || "Cloud Architecture"} href={link}>
                <div className="relative flex flex-col justify-between sm:w-[540px] w-[82vw] p-5 rounded-2xl bg-[#0c102a] border border-white/[0.1] hover:border-purple/40 transition-colors">
                  
                  {/* Category & Badge */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-purple px-2.5 py-1 rounded-md bg-purple/10 border border-purple/20">
                      {category}
                    </span>
                    <span className="text-[11px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                      {architectureBadge}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="font-bold lg:text-xl md:text-lg text-base text-white line-clamp-2 leading-snug mb-2">
                    <a href={link} target="_blank" rel="noopener noreferrer" className="hover:text-purple transition-colors">
                      {title}
                    </a>
                  </h3>

                  {screenshot && (
                    <img
                      src={screenshot}
                      alt={`${title} screenshot`}
                      width={1200}
                      height={630}
                      className="w-full h-36 sm:h-44 object-cover object-[center_35%] rounded-lg border border-white/[0.1] mt-1 mb-1"
                    />
                  )}

                  {/* Impact Metrics Banner */}
                  <div className="my-2 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span className="truncate">{metrics}</span>
                  </div>

                  {/* Description */}
                  <p className="text-neutral-300 font-normal text-xs md:text-sm line-clamp-3 leading-relaxed mb-4">
                    {des}
                  </p>

                  {/* Key Highlights */}
                  <div className="space-y-1.5 mb-4 p-3 rounded-xl bg-black/40 border border-white/[0.05]">
                    <div className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1">
                      Key Architectural Highlights:
                    </div>
                    {highlights?.slice(0, 2).map((highlight: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-1.5 text-xs text-neutral-200">
                        <FaCheck className="text-emerald-400 text-[10px] mt-1 shrink-0" />
                        <span className="line-clamp-2 leading-tight">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Icons & Action Links */}
                  <div className="flex flex-wrap items-center justify-between gap-y-3 pt-3 border-t border-white/[0.08]">
                    <div className="flex items-center gap-2">
                      {iconLists.map((iconName: string, index: number) => (
                        <div
                          key={index}
                          className="border border-white/[0.15] rounded-full bg-black/80 w-8 h-8 flex justify-center items-center text-sm shadow hover:scale-110 transition-transform"
                          title={iconName}
                        >
                          {renderTechIcon(iconName)}
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 whitespace-nowrap">
                      {live && (
                        <a
                          href={live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-emerald-300 hover:text-white transition-colors font-semibold whitespace-nowrap"
                        >
                          Live demo
                        </a>
                      )}
                      <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-xs text-purple hover:text-white transition-colors gap-1.5 font-semibold"
                      >
                        <FaGithub className="text-sm" />
                        <span>Specs &amp; Code</span>
                        <FaLocationArrow className="text-[10px]" color="#CBACF9" />
                      </a>
                    </div>
                  </div>

                </div>
              </PinContainer>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default RecentProjects;
