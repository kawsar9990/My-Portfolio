import type { Skill } from "../../../types/Skill"

interface SkillCardProps {
  skill: Skill
}

export const SkillCard = ({ skill }: SkillCardProps) => {
  return (
    <div
      className={`group relative flex h-full min-h-[132px] flex-col items-center justify-center rounded-2xl border border-black/[0.05] p-5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl hover:shadow-purple-500/10 sm:min-h-[148px] sm:p-6 lg:min-h-[160px] dark:border-white/[0.08] ${skill.lightBg} ${skill.darkBg}`}
    >
      <div className="mb-3 flex h-11 w-11 items-center justify-center transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12">
        {skill.customIcon}
      </div>

      <span className="text-center text-[13px] font-semibold tracking-tight whitespace-nowrap text-slate-800 min-[400px]:text-sm sm:text-base dark:text-slate-100">
        {skill.name}
      </span>
    </div>
  )
}
