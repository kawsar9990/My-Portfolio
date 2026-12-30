"use client"

import { useState } from "react"
import { SKILL_CATEGORIES, SKILLS_DATA } from "@/Data/SkillData"
import { TabNavigation } from "./TabbedShowcaseView"
import { SkillCard } from "./AllSkillsDataView"
import type { CategoryId } from "../../../types/Skill"

export default function TechnicalExpertise() {
  const [activeTab, setActiveTab] = useState<CategoryId>("highlights")
  const activeSkills = SKILLS_DATA[activeTab] || []

  return (
    <section
      id="skills"
      className="relative w-full scroll-mt-24 overflow-hidden bg-slate-50 py-16 font-sans antialiased transition-colors duration-500 sm:py-20 lg:py-24 2xl:py-28 dark:bg-[#141C2B]"
    >
      <div className="pointer-events-none absolute top-1/3 -right-32 h-72 w-72 rounded-full bg-indigo-500/10 blur-[100px] dark:bg-indigo-500/5" />

      <div className="container-site relative z-10">
        <div className="mb-10 flex flex-col items-center text-center md:mb-12">
          <span className="mb-3 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-semibold tracking-widest text-indigo-600 uppercase sm:text-sm dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-400">
            Skills &amp; Stack
          </span>

          <h2 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl lg:text-5xl 2xl:text-6xl dark:text-white">
            Technical{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-violet-400">
              Expertise
            </span>
          </h2>

          <div className="mt-4 mb-4 h-1 w-12 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 lg:w-16" />

          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base 2xl:text-lg dark:text-slate-300">
            Architecting scalable software solutions with modern frameworks,
            reliable system architectures, and cutting-edge tools.
          </p>
        </div>

        <TabNavigation
          categories={SKILL_CATEGORIES}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <div className="mt-8 lg:mt-10">
          <div
            key={activeTab}
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 lg:gap-5"
          >
            {activeSkills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
