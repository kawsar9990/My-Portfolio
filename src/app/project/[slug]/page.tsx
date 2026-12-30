"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { projectsDetailsData } from "@/Data/ProjectDetailsData";
import {
  FiExternalLink,
  FiGithub,
  FiCheckCircle,
  FiArrowLeft,
} from "react-icons/fi";

export default function ProjectDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const projectData = projectsDetailsData[slug];
  const firstImage = projectData?.images?.[0] ?? "";

  const [imageSelection, setImageSelection] = useState<{
    slug: string;
    image: string;
  }>(() => ({ slug, image: firstImage }));

  const selectedImage =
    imageSelection.slug === slug ? imageSelection.image : firstImage;

  if (!projectData) {
    return (
      <main className="bg-slate-50 dark:bg-[#0f172a] text-slate-800 dark:text-slate-100 min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
        <div className="max-w-2xl mx-auto text-center bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-indigo-950/60 rounded-3xl p-8 sm:p-10 shadow-xl shadow-slate-200/50 dark:shadow-none">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-3">
            Project not found
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-6">
            This project may have been moved or the link is incorrect.
          </p>
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-indigo-600/25 cursor-pointer"
          >
            <FiArrowLeft /> Back to All Projects
          </button>
        </div>
      </main>
    );
  }

  const cardClass =
    "bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-indigo-950/60 rounded-3xl p-5 sm:p-8 shadow-xl shadow-slate-200/50 dark:shadow-none";
  const bodyTextClass =
    "text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed";

  return (
    <main className="bg-slate-50 dark:bg-[#0f172a] text-slate-800 dark:text-slate-100 min-h-screen pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto space-y-6"
      >
        <div>
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
          >
            <FiArrowLeft /> Back to All Projects
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-stretch">
          <div className="w-full sm:w-4/5 bg-white dark:bg-[#121624] border border-slate-200 dark:border-[#1e2a4a] rounded-xl p-1.5 shadow-md">
            <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-slate-100 dark:bg-[#1a2138]">
              {selectedImage && (
                <Image
                  src={selectedImage}
                  alt={projectData.title}
                  fill
                  priority
                  sizes="(max-width: 639px) 100vw, 80vw"
                  className="object-cover object-top transition-all duration-300"
                />
              )}
            </div>
          </div>

          <div className="w-full sm:w-1/5 min-w-0 flex sm:flex-col gap-2 overflow-x-auto sm:overflow-x-hidden sm:overflow-y-auto pb-2 sm:pb-0">
            {projectData.images.map((imgSrc, index) => (
              <button
                key={imgSrc}
                type="button"
                aria-label={`View image ${index + 1}`}
                aria-pressed={selectedImage === imgSrc}
                onClick={() => setImageSelection({ slug, image: imgSrc })}
                className={`relative flex-shrink-0 cursor-pointer w-20 h-14 sm:w-full sm:h-20 lg:h-24 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                  selectedImage === imgSrc
                    ? "border-indigo-600 dark:border-indigo-400 shadow-sm"
                    : "border-slate-200 dark:border-slate-800 opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={imgSrc}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  sizes="(max-width: 639px) 80px, 20vw"
                  className="object-cover object-top"
                />
              </button>
            ))}
          </div>
        </div>

        <div className={`${cardClass} space-y-6`}>
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight">
              {projectData.title}
            </h1>
            <p className={bodyTextClass}>{projectData.description}</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {projectData.technologies.map((tech) => (
              <span
                key={tech}
                className="bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200/60 dark:border-indigo-800/60 text-indigo-700 dark:text-indigo-300 text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <Link
              href={projectData.liveDemoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40"
            >
              <FiExternalLink className="text-sm" />
              <span>Live Demo</span>
            </Link>

            {projectData.ProjectRepo && (
              <Link
                href={projectData.ProjectRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-indigo-200 font-semibold text-sm rounded-xl transition-all border border-slate-200 dark:border-slate-700"
              >
                <FiGithub className="text-sm" />
                <span>View Code</span>
              </Link>
            )}
          </div>
        </div>

        <div className={`${cardClass} space-y-3`}>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-2 h-6 bg-indigo-600 rounded-full" />
            Project Overview
          </h2>
          <p className={bodyTextClass}>{projectData.overview}</p>
        </div>

        <div className={`${cardClass} space-y-4`}>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-2 h-6 bg-indigo-600 rounded-full" />
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">
            {projectData.keyFeatures.map((feature) => (
              <div
                key={feature}
                className="flex h-full items-start gap-3 bg-slate-50 dark:bg-slate-800/40 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800"
              >
                <FiCheckCircle className="text-emerald-500 dark:text-emerald-400 text-base flex-shrink-0 mt-0.5" />
                <p className="text-slate-700 dark:text-slate-300 text-sm font-medium leading-snug">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className={`${cardClass} space-y-3`}>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-2 h-6 bg-indigo-600 rounded-full" />
            Challenges & Solutions
          </h2>
          <p className={bodyTextClass}>{projectData.challengesAndSolutions}</p>
        </div>
      </motion.div>
    </main>
  );
}
