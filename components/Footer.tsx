import React from "react";
import MagicButton from "./UI/MagicButton";
import { FaLocationArrow, FaEnvelope, FaPhone, FaMapMarkerAlt, FaFileAlt } from "react-icons/fa";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { socialMedia } from "@/data";

const Footer = () => {
  return (
    <footer className="w-full mb-12 pt-16 pb-10 relative z-10" id="contact">
      <div className="flex flex-col items-center text-center">
        <h1 className="heading lg:max-w-[55vw]">
          Ready to elevate your <span className="text-purple">cloud reliability &amp; deployment velocity?</span>
        </h1>
        <p className="text-white-200 md:mt-6 my-4 max-w-xl text-sm md:text-base leading-relaxed">
          I am actively seeking DevOps / Cloud Engineer opportunities. Whether you need resilient AWS architectures, zero-downtime CI/CD pipelines, or Kubernetes container orchestration, let&apos;s build together.
        </p>

        {/* Contact Badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 my-6 text-xs text-neutral-300">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1]">
            <FaEnvelope className="text-purple" />
            <span>arunagiri1706@gmail.com</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1]">
            <FaPhone className="text-emerald-400" />
            <span>+91 9843917391</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1]">
            <FaMapMarkerAlt className="text-rose-400" />
            <span>Tirupur, Tamil Nadu, India</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
          <a href="mailto:arunagiri1706@gmail.com" className="inline-flex">
            <MagicButton
              title="Let's Connect"
              icon={<FaLocationArrow />}
              position="right"
            />
          </a>
          {/* <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-purple/40 bg-purple/10 px-6 font-medium text-white transition-colors hover:bg-purple/20 text-sm gap-2"
          >
            <FaFileAlt className="text-purple" />
            <span>View DevOps Resume</span>
          </a> */}
        </div>
      </div>

      <div className="flex mt-16 md:flex-row flex-col justify-between items-center border-t border-white/[0.08] pt-8">
        <p className="md:text-sm text-xs text-neutral-400 font-normal">
          © {new Date().getFullYear()} Arunagiri K • AWS Certified Solutions Architect &amp; DevOps Platform Engineer
        </p>
        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <a
            href="https://github.com/Arunagiri17"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 flex justify-center items-center bg-black/60 rounded-xl border border-white/[0.12] hover:border-purple/60 hover:text-purple text-neutral-300 transition-all"
            title="GitHub"
          >
            <FaGithub className="text-lg" />
          </a>
          <a
            href="https://www.linkedin.com/in/arunagiri17/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 flex justify-center items-center bg-black/60 rounded-xl border border-white/[0.12] hover:border-purple/60 hover:text-purple text-neutral-300 transition-all"
            title="LinkedIn"
          >
            <FaLinkedin className="text-lg" />
          </a>
          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 flex justify-center items-center bg-black/60 rounded-xl border border-white/[0.12] hover:border-purple/60 hover:text-purple text-neutral-300 transition-all"
            title="DevOps Resume"
          >
            <FaFileAlt className="text-base" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;