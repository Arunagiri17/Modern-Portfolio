import React from "react";
import { InfiniteMovingCards } from "./UI/InfiniteMovingCards";
import { skills } from "@/data";

const Skills = () => {
  return (
    <div className="py-20" id="projects">
      <h1 className="heading pb-20">
        Abilities In{" "}
        <span className="text-purple">Action</span>
      </h1>
      <div>
        <InfiniteMovingCards items={skills}/>
      </div>
    </div>
  );
};

export default Skills;
