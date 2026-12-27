import React from "react";
import { FaFileAlt } from "react-icons/fa";
import { FaLocationArrow } from "react-icons/fa6";
import { SiAmazonaws } from "react-icons/si";
import MagicButton from "./UI/MagicButton";
import { Spotlight } from "./UI/Spotlight";

const Hero = () => {
  return (
    <div className="pb-10 pt-16 sm:pt-24 relative" id="about">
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

          <a
            href="#certification"
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-200 transition-colors hover:border-amber-400 md:text-sm"
          >
            <SiAmazonaws className="text-xl text-[#FF9900]" aria-hidden />
            AWS Certified Solutions Architect – Associate
          </a>

          <h1 className="font-extrabold leading-tight">
            <span className="block text-5xl text-white sm:text-6xl lg:text-8xl">Arunagiri K</span>
            <span className="mt-3 block text-2xl text-purple sm:text-4xl lg:text-5xl">DevOps &amp; Cloud Engineer</span>
          </h1>

          <p className="mb-8 mt-6 max-w-2xl leading-relaxed text-neutral-300 lg:text-lg">
            I build applications and the AWS platforms they run on. 3+ years of full-stack work with React, Next.js, Python, FastAPI and MySQL, now focused on Terraform, containers and CI/CD.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
            <a href="#projects" className="inline-flex">
              <MagicButton
                title="See my projects"
                icon={<FaLocationArrow />}
                position="right"
              />
            </a>
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-700 bg-[linear-gradient(110deg,#000103,45%,#1e2640,55%,#000103)] bg-[length:200%_100%] px-6 font-medium text-slate-200 transition-colors hover:text-white hover:border-slate-500 text-sm gap-2 shadow-sm"
            >
              <FaFileAlt className="text-purple" />
              <span>View Resume</span>
            </a>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-12 pt-8 border-t border-white/[0.1] w-full max-w-4xl">
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-2xl md:text-3xl font-extrabold text-white whitespace-nowrap">AWS SAA</span>
              <span className="text-xs text-neutral-400 mt-1.5 uppercase tracking-wider whitespace-nowrap">Certified Architect</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-2xl md:text-3xl font-extrabold text-purple whitespace-nowrap">3+ Years</span>
              <span className="text-xs text-neutral-400 mt-1.5 uppercase tracking-wider whitespace-nowrap">Production Exp.</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-2xl md:text-3xl font-extrabold text-white whitespace-nowrap">3</span>
              <span className="text-xs text-neutral-400 mt-1.5 uppercase tracking-wider whitespace-nowrap">Projects</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-2xl md:text-3xl font-extrabold text-emerald-400 whitespace-nowrap">1 Live</span>
              <span className="text-xs text-neutral-400 mt-1.5 uppercase tracking-wider whitespace-nowrap">App on AWS</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
