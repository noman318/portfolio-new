"use client";
import { useSectionInView } from "@/hooks/hooks";
import { skillsData, type Skill } from "@/lib/data";
import { MotionConfig, motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "./SectionHeading";

const SkillLogo = ({ icon: Icon, color, image, invertInDark }: Skill) => {
  if (Icon) {
    return <Icon aria-hidden className="h-5 w-5 shrink-0" style={{ color }} />;
  }
  if (image) {
    return (
      <Image
        src={image}
        alt=""
        width={20}
        height={20}
        className={`h-5 w-5 shrink-0 object-contain ${
          invertInDark ? "dark:invert" : ""
        }`}
      />
    );
  }
  return null;
};

const Skills = () => {
  // On phones the section is taller than the screen, so the default 0.75 never triggers.
  const { ref } = useSectionInView("Skills", 0.3);

  return (
    <section
      ref={ref}
      id="skills"
      className="mb-28 w-full max-w-[53rem] scroll-mt-28 sm:mb-40"
    >
      <SectionHeading>My Skills</SectionHeading>
      <MotionConfig reducedMotion="user">
        <div className="divide-y divide-black/10 rounded-lg border border-black/10 bg-gray-100 dark:divide-white/10 dark:border-white/10 dark:bg-white/10">
          {skillsData.map(({ domain, summary, skills }) => (
            <motion.div
              key={domain}
              className="grid gap-4 p-5 sm:grid-cols-[12rem_1fr] sm:gap-8 sm:p-8"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div>
                <h3 className="text-xl font-semibold">{domain}</h3>
                <p className="mt-1 text-gray-700 dark:text-white/70">
                  {summary}
                </p>
              </div>
              <ul className="flex flex-wrap content-start gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex h-10 items-center gap-2 rounded-lg border border-black/10 bg-white px-3 text-gray-800 dark:border-white/10 dark:bg-white/10 dark:text-white/80"
                  >
                    <SkillLogo {...skill} />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </MotionConfig>
    </section>
  );
};

export default Skills;
