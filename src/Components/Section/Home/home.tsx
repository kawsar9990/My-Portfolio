"use client"

import type { ReactNode } from "react"
import { BiLogoPostgresql } from "react-icons/bi"
import { Typewriter } from "react-simple-typewriter"
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa"
import { Network, Zap, Puzzle, ArrowUpRight } from "lucide-react"
import { RiFiverrFill } from "react-icons/ri"
import { FaSquareUpwork } from "react-icons/fa6"
import { SiFreelancer } from "react-icons/si"

interface TechIcon {
  id: string
  name: string
  colorText: string
  svg: ReactNode
}

const techStackList: TechIcon[] = [
  {
    id: "javascript",
    name: "JavaScript",
    colorText: "text-yellow-600",
    svg: (
      <div className="flex h-6 w-6 items-end justify-end rounded bg-yellow-400 pr-0.5 pb-0.5 text-[10px] font-extrabold text-slate-900 md:h-7 md:w-7 md:text-xs">
        JS
      </div>
    ),
  },
  {
    id: "react",
    name: "React.js",
    colorText: "text-cyan-500",
    svg: (
      <svg className="h-6 w-6 md:h-8 md:w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="12" cy="12" rx="10" ry="4.5" />
        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    colorText: "text-teal-500",
    svg: (
      <svg className="h-6 w-6 md:h-8 md:w-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913.228-1.565.89-2.288 1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913.228-1.565.89-2.288 1.624C10.336 13.382 8.975 12 6.001 12z" />
      </svg>
    ),
  },
  {
    id: "typescript",
    name: "TypeScript",
    colorText: "text-indigo-600",
    svg: (
      <div className="flex h-6 w-6 items-center justify-center rounded bg-blue-600 p-1 text-[10px] font-bold tracking-tighter text-white md:h-7 md:w-7 md:text-xs">
        TS
      </div>
    ),
  },
  {
    id: "nextjs",
    name: "Next.js",
    colorText: "text-slate-900",
    svg: (
      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-xs font-bold tracking-tighter text-white md:h-8 md:w-8 md:text-sm">
        N
      </div>
    ),
  },
  {
    id: "nodejs",
    name: "Node.js",
    colorText: "text-green-600",
    svg: (
      <div className="flex h-6 w-6 items-center justify-center rounded-lg border-2 border-green-600 text-[10px] font-bold text-green-700 md:h-7 md:w-7 md:text-xs">
        JS
      </div>
    ),
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    colorText: "text-[#336791]",
    svg: <BiLogoPostgresql className="h-6 w-6 text-[#336791] md:h-7 md:w-7" />,
  },
  {
    id: "mongodb",
    name: "MongoDB",
    colorText: "text-emerald-600",
    svg: (
      <svg className="h-6 w-6 md:h-8 md:w-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 1.5C12 1.5 5.5 8.33 5.5 13.5C5.5 17.09 8.41 20 12 20C15.59 20 18.5 17.09 18.5 13.5C18.5 8.33 12 1.5 12 1.5ZM12 22.5C11.17 22.5 10.5 21.83 10.5 21H13.5C13.5 21.83 12.83 22.5 12 22.5Z" />
      </svg>
    ),
  },
]

const highlights = [
  { label: "Scalable Architecture", Icon: Network },
  { label: "High Performance", Icon: Zap },
  { label: "Problem Solver", Icon: Puzzle },
]

const socialLinks = [
  { href: "https://github.com/kawsar9990", label: "GitHub", Icon: FaGithub },
  { href: "https://www.linkedin.com/in/kawsar-ahmed-2a466441b", label: "LinkedIn", Icon: FaLinkedinIn },
  { href: "https://www.fiverr.com/kawsar_develope", label: "Fiverr", Icon: RiFiverrFill },
  { href: "https://www.upwork.com/freelancers/~01ea366a2190fd74bd", label: "Upwork", Icon: FaSquareUpwork },
  { href: "https://www.freelancer.com.bd/u/kawsar9999", label: "Freelancer.com", Icon: SiFreelancer },
  { href: "https://wa.me/8801602084187", label: "WhatsApp", Icon: FaWhatsapp },
]

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex w-full scroll-mt-24 items-center justify-center overflow-hidden bg-slate-50 pt-24 pb-16 text-slate-900 transition-colors duration-500 md:pt-28 md:pb-16 lg:pb-16 dark:bg-slate-950 dark:text-slate-100"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:linear-gradient(to_bottom,white_60%,transparent_100%)]" />
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/15 blur-[120px] md:h-[500px] md:w-[500px] dark:bg-purple-500/10" />
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-28 bg-gradient-to-b from-transparent via-slate-50/60 to-slate-50 dark:via-slate-950/60 dark:to-[#141C2B]" />

      <div className="container-site relative z-10 grid items-center gap-8 md:grid-cols-12 md:gap-6 lg:gap-12 2xl:gap-16">
        <div className="space-y-4 text-center md:col-span-7 md:space-y-5 md:text-left lg:space-y-6">
          <div className="inline-flex items-center gap-2 rounded-md border border-indigo-300 bg-indigo-50 px-3 py-1 font-mono text-[11px] tracking-wider text-indigo-800 uppercase md:text-xs dark:border-indigo-500/30 dark:bg-indigo-950/40 dark:text-indigo-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Full Stack Developer
          </div>

          <div>
            <p className="mb-0.5 font-mono text-sm text-indigo-600 md:text-base dark:text-indigo-400">
              Hi, I&apos;m
            </p>
            <h1 className="text-3xl leading-none font-black tracking-tight text-slate-900 sm:text-5xl md:text-4xl lg:text-6xl 2xl:text-7xl dark:text-white">
              Kawsar Ahmed
            </h1>
          </div>

          <h2 className="min-h-[28px] text-lg font-semibold tracking-wide text-indigo-600 sm:text-xl md:min-h-[32px] md:text-xl lg:text-2xl dark:text-indigo-400">
            <Typewriter
              words={[
                "Frontend Developer",
                "Backend Developer",
                "MERN Stack Developer",
                "AI-Integrated App Builder",
                "Full Stack Developer",
                "Software Engineer",
                "DevOps Engineer",
              ]}
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={60}
              deleteSpeed={40}
              delaySpeed={1800}
            />
          </h2>

          <p className="mx-auto max-w-xl text-xs leading-relaxed font-semibold text-slate-600 sm:text-sm md:mx-0 md:text-sm lg:text-base 2xl:max-w-2xl 2xl:text-lg dark:text-slate-300">
            Crafting secure, high-performance web solutions with scalable
            architecture, elegant design, and complex problem-solving at heart.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start md:gap-2.5">
            {highlights.map(({ label, Icon }) => (
              <div
                key={label}
                className="group flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-200 bg-slate-100/70 px-2.5 py-1 font-mono text-[11px] text-slate-600 transition-colors duration-200 hover:border-indigo-400 hover:text-indigo-600 md:text-xs dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400 dark:hover:border-indigo-500/40 dark:hover:text-indigo-300"
              >
                <Icon className="h-3 w-3 text-indigo-500 md:h-3.5 md:w-3.5" />
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1 md:justify-start md:pt-2">
            <a
              href="#projects"
              className="group relative inline-flex w-36 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 py-2.5 text-xs font-semibold text-white shadow-lg shadow-purple-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-purple-600/35 hover:brightness-110 md:w-40 md:py-3 md:text-sm"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="group inline-flex w-36 items-center justify-center gap-2 rounded-xl border border-slate-200/90 bg-white/80 py-2.5 text-xs font-semibold text-slate-800 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-300 hover:bg-white hover:shadow-md md:w-40 md:py-3 md:text-sm dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-purple-500/50 dark:hover:bg-slate-900 dark:hover:shadow-lg dark:hover:shadow-purple-500/10"
            >
              <span>Contact Me</span>
              <span className="flex h-4 w-4 items-center justify-center rounded bg-purple-500/10 text-[10px] text-purple-600 transition-colors duration-300 group-hover:bg-purple-600 group-hover:text-white dark:text-purple-400">
                ↗
              </span>
            </a>
          </div>

          <div className="flex items-center justify-center gap-2.5 pt-1 md:justify-start md:gap-3 md:pt-2">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 shadow-sm transition-all hover:border-purple-300 hover:text-purple-600 md:p-2.5 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-purple-500/40 dark:hover:text-purple-400"
              >
                <Icon className="h-3.5 w-3.5 md:h-4 md:w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center gap-4 md:col-span-5 md:mt-0 md:items-end md:gap-5 lg:gap-6">
          <div className="w-full max-w-xs overflow-hidden rounded-xl border border-white/10 bg-slate-900/95 shadow-xl shadow-purple-500/15 sm:max-w-sm 2xl:max-w-md">
            <div className="flex items-center gap-2 border-b border-white/10 px-3.5 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="ml-2 font-mono text-[10px] text-slate-400 md:text-[11px]">
                kawsar.ts
              </span>
            </div>

            <pre className="overflow-x-auto p-3.5 font-mono text-[11px] leading-relaxed text-slate-300 md:p-4 lg:text-xs">
              <code>
                <span className="text-indigo-500">interface</span>{" "}
                <span className="text-yellow-300">Developer</span> &#123;{"\n"}
                {"  "}role: <span className="text-teal-400">string</span>;{"\n"}
                {"  "}stack: <span className="text-teal-400">string[]</span>;{"\n"}
                {"  "}available: <span className="text-teal-400">boolean</span>;{"\n"}
                &#125;{"\n\n"}
                <span className="text-indigo-300">const</span>{" "}
                <span className="text-indigo-400">kawsar</span>:{" "}
                <span className="text-yellow-300">Developer</span> = &#123;{"\n"}
                {"  "}role:{" "}
                <span className="text-amber-300">
                  &quot;Full Stack Developer&quot;
                </span>
                ,{"\n"}
                {"  "}stack: [<span className="text-amber-300">&quot;React&quot;</span>,{" "}
                <span className="text-amber-300">&quot;Node&quot;</span>,{" "}
                <span className="text-amber-300">&quot;PostgreSQL&quot;</span>],{"\n"}
                {"  "}available: <span className="text-indigo-400">true</span>,{"\n"}
                &#125;;
                <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-purple-400 align-middle" />
              </code>
            </pre>
          </div>

          <div className="flex w-full max-w-xs flex-wrap items-stretch justify-center gap-2 sm:max-w-sm 2xl:max-w-md">
            {techStackList.map((tech) => (
              <div
                key={tech.id}
                className="group flex basis-[calc(50%-0.25rem)] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/70 px-1.5 py-1.5 text-[11px] font-semibold whitespace-nowrap text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:bg-white hover:text-purple-900 hover:shadow-md hover:shadow-purple-500/10 sm:basis-[calc(33.333%-0.45rem)] md:py-2 lg:gap-2 lg:px-2 lg:text-xs dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-purple-500/50 dark:hover:bg-slate-900/90 dark:hover:text-white dark:hover:shadow-purple-500/10"
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center md:h-6 md:w-6 lg:h-7 lg:w-7 ${tech.colorText}`}
                >
                  <span className="origin-center scale-75">{tech.svg}</span>
                </span>
                {tech.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
