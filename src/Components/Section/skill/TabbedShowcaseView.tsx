import type { Category, CategoryId } from "../../../types/Skill"

interface TabNavigationProps {
  categories: Category[]
  activeTab: CategoryId
  setActiveTab: (id: CategoryId) => void
}

export const TabNavigation = ({
  categories,
  activeTab,
  setActiveTab,
}: TabNavigationProps) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
      {categories.map((tab) => {
        const isActive = activeTab === tab.id

        return (
          <button
            key={tab.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => setActiveTab(tab.id)}
            className={`cursor-pointer rounded-xl px-4 py-2.5 text-xs font-bold whitespace-nowrap transition-all duration-300 ease-in-out focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:outline-none sm:px-6 sm:py-3 sm:text-sm dark:focus-visible:ring-offset-slate-950 ${
              isActive
                ? "scale-105 bg-indigo-600 text-white shadow-xl shadow-indigo-500/30"
                : "border border-indigo-200/80 bg-white/70 text-indigo-600 hover:-translate-y-0.5 hover:bg-indigo-100 dark:border-indigo-900/40 dark:bg-slate-900 dark:text-indigo-400 dark:hover:bg-slate-800"
            }`}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
