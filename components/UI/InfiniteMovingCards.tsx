"use client";

import { cn } from "@/utils/cn";
import React, { useEffect, useState } from "react";
import {
  SiAmazonaws,
  SiTerraform,
  SiKubernetes,
  SiDocker,
  SiGithubactions,
  SiPrometheus,
  SiGrafana,
  SiArgo,
  SiPython,
  SiLinux,
  SiNextdotjs,
  SiReact,
  SiFastapi,
  SiMysql,
  SiTypescript,
} from "react-icons/si";

export interface TechItem {
  id: number;
  name: string;
  icon?: string;
  img?: string;
}

const getTechIcon = (iconName?: string) => {
  switch (iconName?.toLowerCase()) {
    case "aws":
      return <SiAmazonaws className="text-[#FF9900] text-2xl" />;
    case "terraform":
      return <SiTerraform className="text-[#844FBA] text-2xl" />;
    case "kubernetes":
      return <SiKubernetes className="text-[#326CE5] text-2xl" />;
    case "docker":
      return <SiDocker className="text-[#2496ED] text-2xl" />;
    case "githubactions":
      return <SiGithubactions className="text-[#2088FF] text-2xl" />;
    case "prometheus":
      return <SiPrometheus className="text-[#E6522C] text-2xl" />;
    case "grafana":
      return <SiGrafana className="text-[#F46800] text-2xl" />;
    case "argocd":
      return <SiArgo className="text-[#EF7B4D] text-2xl" />;
    case "python":
      return <SiPython className="text-[#3776AB] text-2xl" />;
    case "linux":
      return <SiLinux className="text-[#FCC624] text-2xl" />;
    case "nextjs":
      return <SiNextdotjs className="text-white text-2xl" />;
    case "react":
      return <SiReact className="text-[#61DAFB] text-2xl" />;
    case "fastapi":
      return <SiFastapi className="text-[#05998B] text-2xl" />;
    case "mysql":
      return <SiMysql className="text-[#4479A1] text-2xl" />;
    case "typescript":
      return <SiTypescript className="text-[#3178C6] text-2xl" />;
    default:
      return null;
  }
};

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "normal",
  pauseOnHover = true,
  className,
}: {
  items: TechItem[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLUListElement>(null);

  useEffect(() => {
    addAnimation();
  }, []);

  const [start, setStart] = useState(false);

  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }

  const getDirection = () => {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "forwards"
        );
      } else {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "reverse"
        );
      }
    }
  };

  const getSpeed = () => {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "20s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "35s");
      } else {
        containerRef.current.style.setProperty("--animation-duration", "65s");
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex min-w-full shrink-0 gap-4 py-4 w-max flex-nowrap",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item, idx) => {
          const iconEl = getTechIcon(item.icon);
          return (
            <li
              key={`${item.name}-${idx}`}
              className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-white/[0.1] bg-[#0c102a]/80 backdrop-blur-md shadow-lg shrink-0 hover:border-purple/50 transition-colors"
            >
              {iconEl ? (
                iconEl
              ) : item.img ? (
                <img src={item.img} alt={item.name} className="w-6 h-6 object-contain" />
              ) : null}
              <span className="text-sm font-semibold text-neutral-200">
                {item.name}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
