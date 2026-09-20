"use client";

import { projects } from "@/data";
import React, { useState } from "react";
import { PinContainer } from "./UI/3d-pin";
import { FaLocationArrow, FaGithub, FaCheck, FaServer, FaGears, FaBookOpen } from "react-icons/fa6";
import { SiAmazonaws, SiTerraform, SiKubernetes, SiDocker, SiGithubactions, SiPrometheus, SiGrafana, SiPython, SiArgo, SiLinux } from "react-icons/si";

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
    default:
      return <FaServer className="text-purple" title={name} />;
  }
};

const RecentProjects = () => {
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  return (
    <section className="py-20 relative z-10" id="projects">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-purple/40 bg-purple/10 text-purple text-xs font-semibold uppercase tracking-wider mb-3">
          <FaGears className="text-sm" /> Enterprise Architectures
        </div>
        <h1 className="heading">
          Featured <span className="text-purple">Cloud &amp; DevOps Projects</span>
        </h1>
        <p className="text-white-200 text-sm md:text-base max-w-2xl mx-auto mt-3">
          Engineered for high scalability, zero-downtime reliability, and cost-effective automation on AWS. These projects showcase real-world infrastructure and DevSecOps capabilities.
        </p>
      </div>

      {/* Guide Banner Notice */}
      <div className="max-w-4xl mx-auto mb-10 p-4 rounded-2xl bg-gradient-to-r from-blue-900/30 via-purple/20 to-blue-900/30 border border-purple/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple/20 text-purple shrink-0">
            <FaBookOpen className="text-lg" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Full Implementation Roadmap Available</h4>
            <p className="text-xs text-neutral-300">
              Complete step-by-step technical blueprints, Terraform code, and interview defense guides are documented in our repository guide.
            </p>
          </div>
        </div>
        <a
          href="https://github.com/Arunagiri17/Modern-Portfolio/blob/main/DEVOPS_PROJECTS_ROADMAP.md"
          target="_blank"
          rel="noopener noreferrer"
          className="whitespace-nowrap px-4 py-2 text-xs font-bold rounded-xl bg-purple hover:bg-purple/80 text-white transition-all shadow-lg shadow-purple/20"
        >
          View Project Roadmap
        </a>
      </div>

      <div className="flex flex-wrap items-center justify-center p-4 gap-x-16 gap-y-12 mt-6">
        {projects.map((project) => {
          const { id, title, des, img, category, architectureBadge, metrics, highlights, iconLists, link, github } = project;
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
                    {title}
                  </h3>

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
                  <div className="flex items-center justify-between pt-3 border-t border-white/[0.08]">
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

                    <div className="flex items-center gap-3">
                      <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-xs text-purple hover:text-white transition-colors gap-1.5 font-semibold"
                        onClick={(e) => e.stopPropagation()}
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
