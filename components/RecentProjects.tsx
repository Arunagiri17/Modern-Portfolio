import { projects } from "@/data";
import React from "react";
import { FaArrowRight, FaCheck, FaExternalLinkAlt, FaServer } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { SiAmazonaws, SiDocker, SiFastapi, SiGithubactions, SiGrafana, SiNextdotjs, SiPostgresql, SiPrometheus, SiPython, SiTerraform, SiTypescript } from "react-icons/si";

const icons: Record<string, [React.ElementType, string]> = {
  AWS: [SiAmazonaws, "text-[#FF9900]"],
  Docker: [SiDocker, "text-[#2496ED]"],
  FastAPI: [SiFastapi, "text-[#05998B]"],
  "GitHub Actions": [SiGithubactions, "text-[#2088FF]"],
  Grafana: [SiGrafana, "text-[#F46800]"],
  "Next.js": [SiNextdotjs, "text-white"],
  PostgreSQL: [SiPostgresql, "text-[#7BA0F0]"],
  Prometheus: [SiPrometheus, "text-[#E6522C]"],
  Python: [SiPython, "text-[#5A9FD4]"],
  Terraform: [SiTerraform, "text-[#A067DA]"],
  TypeScript: [SiTypescript, "text-[#3178C6]"],
};

const card = "rounded-3xl border border-white/[0.12] bg-gradient-to-b from-[#0e1233] to-[#06091e]";

const Tech = ({ names }: { names: string[] }) => (
  <ul className="flex flex-wrap content-start gap-2">
    {names.map((name) => {
      const [Icon, color] = icons[name] ?? [FaServer, "text-purple"];
      return (
        <li key={name} className="flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-black/40 px-3 py-1 text-xs text-neutral-200">
          <Icon className={color} aria-hidden /> {name}
        </li>
      );
    })}
  </ul>
);

const Highlights = ({ items }: { items: string[] }) => (
  <ul className="space-y-2.5">
    {items.map((item) => (
      <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-neutral-200">
        <FaCheck className="mt-1.5 shrink-0 text-xs text-emerald-400" aria-hidden />
        {item}
      </li>
    ))}
  </ul>
);

const Flow = ({ title, steps }: { title: string; steps: string[][] }) => (
  <div>
    <h4 className="mb-3 text-sm font-semibold text-purple">{title}</h4>
    <ol className="flex flex-col gap-2 md:flex-row md:items-stretch">
      {steps.map(([name, detail], i) => (
        <li key={name} className="flex flex-1 items-center gap-2">
          {i > 0 && <FaArrowRight className="hidden shrink-0 text-xs text-neutral-500 md:block" aria-hidden />}
          <div className="flex h-full w-full items-center justify-between gap-3 rounded-xl border border-white/[0.1] bg-black/40 px-3 py-2 md:block md:py-2.5 md:text-center">
            <div className="text-sm font-semibold text-white">{name}</div>
            <div className="text-right text-xs text-neutral-400 md:text-center">{detail}</div>
          </div>
        </li>
      ))}
    </ol>
  </div>
);

const CodeLink = ({ href, title }: { href: string; title: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Code for ${title}`}
    className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/[0.2] px-5 text-sm font-semibold text-white transition-colors hover:border-purple hover:text-purple"
  >
    <FaGithub aria-hidden /> View code
  </a>
);

const RecentProjects = () => {
  const [featured, ...others] = projects;
  return (
    <section className="relative z-10 py-12 md:py-20" id="projects">
      <div className="mb-10 text-center">
        <h2 className="heading">
          <span className="text-purple">Full-Stack &amp; Cloud</span> Projects
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-white-200 md:text-base">
          One live app you can try now, plus observability and disaster recovery projects.
        </p>
      </div>

      <article className={`${card} mx-auto max-w-6xl p-5 md:p-10`}>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <a href={featured.live} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl border border-white/[0.12] transition-colors hover:border-purple lg:order-2">
            <img src={featured.screenshot} alt="MedTrack home page showing a device tag marked Ready to use" width={1200} height={630} className="h-auto w-full" />
          </a>
          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" /> Live on AWS
            </p>
            <h3 className="text-3xl font-bold text-white md:text-4xl">{featured.title}</h3>
            <p className="mb-6 mt-3 leading-relaxed text-neutral-300">{featured.des}</p>
            <div className="flex flex-wrap gap-3">
              <a
                href={featured.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-purple px-5 text-sm font-bold text-black-100 transition-colors hover:bg-white"
              >
                Live demo <FaExternalLinkAlt className="text-xs" aria-hidden />
              </a>
              <CodeLink href={featured.github} title={featured.title} />
            </div>
          </div>
        </div>

        <div className="my-8 space-y-6 border-y border-white/[0.1] py-8">
          <Flow title="How a request travels" steps={[["Browser", "Next.js on GitHub Pages"], ["CloudFront", "HTTPS for the API"], ["AWS Lambda", "FastAPI"], ["PostgreSQL", "Neon"]]} />
          <Flow title="How a change ships" steps={[["Push", "GitHub Actions"], ["Checks", "Tests and security scans"], ["Staging", "Browser tests"], ["Approval", "Manual"], ["Production", "Rolls back if unhealthy"]]} />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <Highlights items={featured.highlights} />
          <Tech names={featured.iconLists} />
        </div>
      </article>

      <div className="mx-auto mt-6 grid max-w-6xl gap-6 md:grid-cols-2">
        {others.map((project) => (
          <article key={project.id} className={`${card} flex flex-col gap-5 p-5 md:p-8`}>
            <div>
              <p className="mb-2 text-sm font-semibold text-emerald-300">{project.metrics}</p>
              <h3 className="text-xl font-bold text-white md:text-2xl">{project.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300 md:text-base">{project.des}</p>
            </div>
            <Highlights items={project.highlights} />
            <Tech names={project.iconLists} />
            <div className="mt-auto pt-1">
              <CodeLink href={project.github} title={project.title} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default RecentProjects;
