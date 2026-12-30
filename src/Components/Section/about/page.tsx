'use client';

import Image from 'next/image';

export default function About() {
  return (
    <>
      <style>{`
        .about-wrap {
          max-width: 1400px;
          margin-left: auto;
          margin-right: auto;
        }
        @media (min-width: 1600px) {
          .about-wrap { max-width: 1500px; }
        }
        @media (min-width: 2000px) {
          .about-wrap { max-width: 1600px; }
        }
        @media (min-width: 768px) {
          .about-photo {
            max-width: 470px;
            margin-left: auto;
            margin-right: auto;
          }
          .about-photo-box {
            aspect-ratio: 4 / 5;
            height: auto;
          }
        }
      `}</style>
    <section className="relative w-full bg-slate-50 dark:bg-[#141C2B] py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 text-gray-800 dark:text-gray-100 antialiased font-sans overflow-hidden transition-colors duration-500">

      <div className="pointer-events-none absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-slate-50/80 to-transparent dark:from-[#0f1624]/70 dark:to-transparent" />

      <div className="about-wrap relative z-10">
        <div className="flex flex-col items-center text-center mb-8 md:mb-10 lg:mb-14">
          <span className="text-[11px] sm:text-xs lg:text-sm font-semibold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase bg-indigo-50 dark:bg-indigo-950/60 px-3.5 py-1 md:py-1.5 rounded-full mb-2.5 border border-indigo-200 dark:border-indigo-800">
            Get To Know Me
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-5xl font-black tracking-tight text-gray-900 dark:text-white">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9333ea] to-indigo-500">Myself</span>
          </h2>
          <div className="w-12 lg:w-16 h-1 bg-[#9333ea] rounded-full mt-3 lg:mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-5 lg:gap-16 items-stretch">
          <div className="md:col-span-5 lg:col-span-5 flex flex-col justify-center h-full">
            <div className="about-photo relative w-full h-full max-w-[320px] sm:max-w-[380px] md:max-w-none mx-auto flex flex-col">
              <div className="about-photo-box relative w-full h-full min-h-[350px] md:min-h-[380px] lg:min-h-[420px] aspect-[4/5] md:aspect-auto rounded-2xl overflow-hidden bg-white dark:bg-slate-900 shadow-lg border border-gray-200/80 dark:border-slate-800 flex-1">
                <Image
                  src="https://res.cloudinary.com/dkmzakgx2/image/upload/v1791688271/28491541824_rgb5ve.jpg"
                  alt="Kawsar Ahmed - Software Engineer"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/55 to-transparent" />
              </div>
            </div>
          </div>

          <div className="md:col-span-7 lg:col-span-7 flex flex-col justify-between space-y-2 md:space-y-2.5 lg:space-y-4 text-left">
            <div>
              <h3 className="text-base sm:text-lg md:text-lg lg:text-3xl font-bold text-gray-900 dark:text-white leading-snug mb-1.5 md:mb-2">
                Building Web Applications with <span className="text-indigo-600 dark:text-indigo-400">Clean Code</span> from UI to Database
              </h3>

              <p className="text-gray-600 dark:text-gray-300 text-[11px] sm:text-xs md:text-[11.5px] lg:text-base leading-snug md:leading-relaxed mb-1.5 md:mb-2">
                I&apos;m <strong className="text-gray-900 dark:text-white font-semibold">Kawsar Ahmed</strong>, a{' '}
                <strong className="text-gray-900 dark:text-white font-semibold">Software Engineer</strong> and{' '}
                <strong className="text-gray-900 dark:text-white font-semibold">Full Stack Developer</strong>, and a Diploma student in Computer Science &amp; Technology at Tangail Polytechnic Institute.
              </p>

              <p className="text-gray-600 dark:text-gray-300 text-[11px] sm:text-xs md:text-[11.5px] lg:text-base leading-snug md:leading-relaxed mb-1.5 md:mb-2">
                I build web applications using React.js, Next.js, TypeScript, Node.js, Express.js, Fastify and Socket.IO, with MongoDB, PostgreSQL, Redis and Supabase ecommerce sites, SaaS platforms, booking systems, dashboards and real-time features. My projects include GoKawsar, a travel booking platform, Toolify, a 50+ tool SaaS workspace, KawsarShop, a full-stack e-commerce site, and KMStreamX, a real-time streaming platform.
              </p>

              <p className="text-gray-600 dark:text-gray-300 text-[11px] sm:text-xs md:text-[11.5px] lg:text-base leading-snug md:leading-relaxed">
                I am looking for a Junior Full Stack Developer job or a paid internship, and I am open to work in Dhaka.
              </p>

              <p className="text-gray-600 dark:text-gray-300 text-[11px] sm:text-xs md:text-[11.5px] lg:text-base leading-snug md:leading-relaxed mt-1.5 md:mt-2">
                Currently I am deepening my skills in system design, DevOps and AI-powered features, and I enjoy turning real problems into clean, scalable products that people actually love to use.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 md:gap-2.5 lg:gap-3 pt-1">
              <div className="p-2 md:p-2.5 lg:p-3 rounded-xl bg-white dark:bg-slate-800/60 border border-gray-200/60 dark:border-slate-700/60 shadow-sm">
                <p className="text-[9px] sm:text-[10px] lg:text-xs text-gray-500 dark:text-gray-400 font-medium">Specialization</p>
                <p className="text-[8px] md:text-[11px] lg:text-sm font-bold text-gray-800 dark:text-gray-200 mt-0.5">Full-Stack & SaaS</p>
              </div>
              <div className="p-2 md:p-2.5 lg:p-3 rounded-xl bg-white dark:bg-slate-800/60 border border-gray-200/60 dark:border-slate-700/60 shadow-sm">
                <p className="text-[9px] sm:text-[10px] lg:text-xs text-gray-500 dark:text-gray-400 font-medium">Core Focus</p>
                <p className="text-[8px] md:text-[11px] lg:text-sm font-bold text-gray-800 dark:text-gray-200 mt-0.5">Next.js & Real-Time Apps</p>
              </div>
            </div>

            <div className="pt-1.5 md:pt-2 lg:pt-3 flex items-center gap-2 md:gap-3 w-full">
              <a
                href="#contact"
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-[11px] sm:text-xs lg:text-sm px-3 md:px-4 lg:px-6 py-2 md:py-2.5 lg:py-3 rounded-xl shadow-md shadow-indigo-500/20 transition-all duration-300 text-center whitespace-nowrap"
              >
                Let&apos;s Connect
                <svg className="w-3.5 h-3.5 lg:w-4 lg:h-4 ml-0.5 -mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              <a
                href="#projects"
                className="flex-1 inline-flex items-center justify-center gap-1 bg-white dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-800 dark:text-gray-200 font-semibold text-[11px] sm:text-xs lg:text-sm px-3 md:px-4 lg:px-6 py-2 md:py-2.5 lg:py-3 rounded-xl border border-gray-300/80 dark:border-slate-700 shadow-sm transition-all duration-300 text-center whitespace-nowrap"
              >
                <span>View Projects</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
