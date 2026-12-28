"use client";
import React from "react";
import SectionHeading from "./SectionHeading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/hooks/hooks";

const About = () => {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
      ref={ref}
    >
      <SectionHeading>About me</SectionHeading>
      <p className="mb-3">
        I lead two applications for oil and gas projects at{" "}
        <span className="font-medium">Ingenero Technologies</span> in Mumbai.
        Since 2022 I've also worked on an auction platform, a workflow tool for
        Delhi Police and a product that tracks cloud costs across AWS, Azure and
        GCP.
      </p>

      <p className="mb-3">
        My core stack is{" "}
        <span className="font-medium">
          React, Next.js, TypeScript, Node.js, Express and MongoDB
        </span>
        . I also run Azure DevOps pipelines, deploy with Docker, and build AI
        agents with Python and CrewAI. The part I enjoy most is finally cracking
        a hard problem.
      </p>

      <p>
        Away from code, I play video games, watch movies and travel.
      </p>
    </motion.section>
  );
};

export default About;
