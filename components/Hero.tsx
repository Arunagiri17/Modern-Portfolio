import React from "react";
import { Spotlight } from "./UI/Spotlight";
import { TextGenerateEffect } from "./UI/TextGenerateEffect";
import MagicButton from "./UI/MagicButton";
import { FaLocationArrow } from "react-icons/fa6";
import { FaFileAlt, FaCloud, FaAws, FaShieldAlt } from "react-icons/fa";
import { SiAmazonaws } from "react-icons/si";

const Hero = () => {
  return (
    <div className="pb-16 pt-8 sm:pt-20 relative" id="about">
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="-top-10 -left-full h-[80vh] w-[50vw]"
          fill="purple"
        />
        <Spotlight className="-top-28 -left-80 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      <div className="h-screen w-full dark:bg-black-100 bg-white dark:bg-grid-white/[0.03] bg-grid-black/[0.2] flex items-center justify-center absolute top-0 left-0">
        <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100 bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      </div>

      <div className="flex justify-center relative mt-4 sm:mt-6 mb-12 z-10">
        <div className="max-w-[89vw] md:max-w-3xl lg:max-w-[70vw] flex flex-col items-center justify-center text-center">

          {/* AWS Certification Ribbon */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-amber-500/40 bg-amber-500/10 backdrop-blur-md mb-6 hover:border-amber-400 transition-all cursor-pointer">
            <SiAmazonaws className="text-xl text-[#FF9900]" />
            <span className="text-xs md:text-sm font-semibold text-amber-200 tracking-wide">
              AWS Certified Solutions Architect – Associate
            </span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>

          <h2 className="uppercase tracking-widest text-xs text-center text-blue-100 max-w-lg mb-2">
            Cloud Architecture • Infrastructure as Code • DevSecOps
          </h2>

          <TextGenerateEffect
            className="text-center text-[32px] sm:text-[40px] md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4"
            words="Automating Resilient Cloud Infrastructure with Full-Stack Engineering Depth"
          />

          <p className="text-center md:tracking-wide mb-8 text-sm md:text-base lg:text-lg text-neutral-300 max-w-3xl leading-relaxed">
            Hi, I&apos;m <span className="text-white font-bold">Arunagiri K</span>. A Cloud &amp; DevOps Engineer with 1+ years of production full-stack background (Python, FastAPI, React, MySQL). I bridge the gap between application code and cloud platforms — architecting secure, cost-optimized, and self-healing systems on AWS with Terraform, Kubernetes, and automated CI/CD pipelines.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
            <a href="#projects" className="inline-flex">
              <MagicButton
                title="Explore Cloud Projects"
                icon={<FaLocationArrow />}
                position="right"
              />
            </a>
            {/* <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-700 bg-[linear-gradient(110deg,#000103,45%,#1e2640,55%,#000103)] bg-[length:200%_100%] px-6 font-medium text-slate-200 transition-colors hover:text-white hover:border-slate-500 text-sm gap-2 shadow-sm"
            >
              <FaFileAlt className="text-purple" />
              <span>DevOps Resume</span>
            </a> */}
            <a
              href="#certification"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-white/[0.15] bg-black/40 px-5 font-medium text-slate-300 transition-colors hover:text-white hover:border-amber-400/50 text-sm gap-2"
            >
              <FaShieldAlt className="text-amber-400" />
              <span>AWS Credentials</span>
            </a>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-14 pt-8 border-t border-white/[0.1] w-full max-w-4xl">
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-2xl md:text-3xl font-extrabold text-white whitespace-nowrap">AWS SAA</span>
              <span className="text-xs text-neutral-400 mt-1.5 uppercase tracking-wider whitespace-nowrap">Certified Architect</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-2xl md:text-3xl font-extrabold text-purple whitespace-nowrap">1+ Years</span>
              <span className="text-xs text-neutral-400 mt-1.5 uppercase tracking-wider whitespace-nowrap">Production Exp.</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-2xl md:text-3xl font-extrabold text-white whitespace-nowrap">4+</span>
              <span className="text-xs text-neutral-400 mt-1.5 uppercase tracking-wider whitespace-nowrap">Cloud Projects</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-2xl md:text-3xl font-extrabold text-emerald-400 whitespace-nowrap">99.99%</span>
              <span className="text-xs text-neutral-400 mt-1.5 uppercase tracking-wider whitespace-nowrap">Reliability Mindset</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
