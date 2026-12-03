import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "DevMate",
    number: "01",
    category: "Collaborative Developer Platform",
    image: "/devmate.png",

    details: [
      {
        heading: "The Problem",
        description:
          "Developers often need multiple tools to communicate, collaborate, and get coding assistance. Switching between chat applications and AI tools can interrupt their development workflow.",
      },
      {
        heading: "My Contribution",
        description:
          "Built a collaborative platform featuring real-time messaging, friend connections, and an AI coding assistant directly inside conversations. Integrated Google Gemini AI through Google AI Studio to provide coding assistance using simple @ai commands.",
      },
      {
        heading: "Key Outcomes",
        description:
          "Developers can solve coding problems, understand concepts, and generate practical frontend and backend code. For example, '@ai create an Express server' generates ready-to-use server.js and package.json files, helping developers build real-world MERN stack projects.",
      },
    ],

    technologies: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "Tailwind CSS",
      "Google AI Studio",
      "AI Integration",
      "JWT Authentication",
      "Cookie-Based Auth",
      "Input Validation",
      "Rate Limiting",
    ],

    github: "https://github.com/mantu0019/3_soen",
    live: "https://devmate-sooty.vercel.app/",
  },

  {
    title: "URL Shortener",
    number: "02",
    category: "Full Stack Web Application",
    image: "/urlshortner.png",

    details: [
      {
        heading: "The Problem",
        description:
          "Long and complicated URLs are difficult to share, remember, and manage, especially across messaging platforms and social media.",
      },
      {
        heading: "My Contribution",
        description:
          "Developed a full-stack URL shortening application using the MERN stack, implementing URL processing, short-link generation, and backend API integration.",
      },
      {
        heading: "Key Outcomes",
        description:
          "Users can convert lengthy URLs into short, clean, and shareable links. Visiting a generated short URL automatically redirects users to the original destination.",
      },
    ],

    technologies: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "REST API",
    ],

    github: "https://github.com/mantu0019/2_url-shortner",
    live: "https://two-url-shortner-1.onrender.com/",
  },

  {
    title: "JobPilot",
    number: "03",
    category: "AI-Powered Career Assistant",
    image: "/jobpilot.png",

    details: [
      {
        heading: "The Problem",
        description:
          "Job seekers often struggle to identify skill gaps, prepare for specific job roles, and customize their resumes according to job descriptions.",
      },
      {
        heading: "My Contribution",
        description:
          "Developed an AI-powered career assistant where users can upload resumes, provide job descriptions, and enter their skills to generate personalized career preparation roadmaps.",
      },
      {
        heading: "Key Outcomes",
        description:
          "Generates a personalized 10-day interview preparation roadmap and an improved, job-specific resume to help candidates prepare for their target roles.",
      },
    ],

    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AI Integration",
      "Resume Generation",
      "JWT Authentication",
      "Cookie-Based Auth",
      "Input Validation",
      "Rate Limiting",
    ],

    github: "https://github.com/mantu0019/GEN-AI",
    live: "https://jobpilotai-lyart.vercel.app/",
  },
];

function ProjectSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 1024px)",
          mobile: "(max-width: 1023px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { desktop, reduceMotion } = context.conditions;

          if (reduceMotion) return;

          // HEADING ANIMATION
          gsap.fromTo(
            ".projects-heading > *",
            {
              y: 40,
              autoAlpha: 0,
              filter: "blur(10px)",
            },
            {
              y: 0,
              autoAlpha: 1,
              filter: "blur(0px)",
              duration: 0.9,
              stagger: 0.15,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ".projects-heading",
                start: "top 90%",
                toggleActions: "play reverse play reverse",
              },
            }
          );

          // PROJECT ANIMATIONS
          gsap.utils.toArray(".project-row").forEach((row, index) => {
            const image = row.querySelector(".project-visual");
            const tech = row.querySelector(".project-tech");
            const content = row.querySelector(".project-info");

            const distance = desktop ? 100 : 35;

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: row,
                start: "top 85%",
                toggleActions: "play reverse play reverse",
              },
            });

            // IMAGE ANIMATION
            tl.fromTo(
              image,
              {
                x: -distance,
                autoAlpha: 0,
                scale: 0.94,
                filter: "blur(12px)",
              },
              {
                x: 0,
                autoAlpha: 1,
                scale: 1,
                filter: "blur(0px)",
                duration: 1.1,
                ease: "power4.out",
              }
            );

            // TECHNOLOGY PANEL ANIMATION
            tl.fromTo(
              tech,
              {
                y: 30,
                autoAlpha: 0,
                filter: "blur(8px)",
              },
              {
                y: 0,
                autoAlpha: 1,
                filter: "blur(0px)",
                duration: 0.8,
                ease: "power3.out",
              },
              "-=0.7"
            );

            // RIGHT CONTENT ANIMATION
            tl.fromTo(
              content.children,
              {
                x: 35,
                y: 20,
                autoAlpha: 0,
                filter: "blur(8px)",
              },
              {
                x: 0,
                y: 0,
                autoAlpha: 1,
                filter: "blur(0px)",
                duration: 0.8,
                stagger: 0.13,
                ease: "power3.out",
              },
              "-=0.9"
            );
          });
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-hidden px-4 pt-8 pb-8 sm:px-6 sm:pt-10 sm:pb-10 lg:px-8"
    >
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute left-[-150px] top-40 h-80 w-80 rounded-full bg-[#D4AF37]/[0.06] blur-[130px]" />

      <div className="pointer-events-none absolute right-[-150px] top-[60%] h-80 w-80 rounded-full bg-[#D4AF37]/[0.05] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* HEADING */}
        <div className="projects-heading mb-14 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            <span className="relative inline-block uppercase tracking-[0.18em] font-extrabold drop-shadow-[0_0_18px_rgba(212,175,55,0.2)]">
              Projects
              <span className="absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-gradient-to-r from-[#D4AF37] to-transparent" />
            </span>
          </h2>
        </div>

        {/* PROJECT LIST */}
        <div className="space-y-12 lg:space-y-16">

          {projects.map((project) => (
            <article
              key={project.title}
              className="project-row group relative"
            >
              {/* MAIN CARD */}
              <div className="relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-white/[0.025] p-4 shadow-[0_25px_80px_rgba(0,0,0,0.2)] backdrop-blur-2xl transition-all duration-500 hover:border-[#D4AF37]/30 hover:bg-white/[0.04] sm:p-6 lg:p-8">

                {/* CARD GLOW */}
                <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-[#D4AF37]/[0.04] blur-[100px] transition-all duration-700 group-hover:bg-[#D4AF37]/[0.10]" />

                {/* MAIN GRID */}
                <div className="relative grid items-start gap-8 lg:grid-cols-2 lg:gap-12">

                  {/* ================================= */}
                  {/* LEFT COLUMN - IMAGE + TECHNOLOGY */}
                  {/* ================================= */}

                  <div className="flex flex-col gap-6">

                    {/* PROJECT IMAGE */}
                    <div className="project-visual">
                      <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-white/10 bg-black/40">

                        <img
                          src={project.image}
                          alt={`${project.title} website preview`}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105"
                        />

                        {/* IMAGE OVERLAY */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-40" />

                        {/* PROJECT NUMBER */}
                        <div className="absolute left-5 top-5 rounded-lg border border-white/10 bg-black/40 px-4 py-2 font-mono text-xs text-white backdrop-blur-xl">
                          PROJECT_{project.number}
                        </div>

                        {/* FEATURED LABEL */}
                        <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs text-white/90 backdrop-blur-xl">
                          <span className="h-2 w-2 animate-pulse rounded-full bg-[#D4AF37]" />
                          Featured Project
                        </div>

                        {/* HOVER ICON */}
                        <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-xl transition-all duration-500 group-hover:rotate-45 group-hover:border-[#D4AF37]/50 group-hover:text-[#D4AF37]">
                          <ArrowUpRight size={20} />
                        </div>
                      </div>
                    </div>

                    {/* TECHNOLOGY PANEL */}
                    <div className="project-tech relative overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.025] p-5 sm:p-6 transition-all duration-500 hover:border-[#D4AF37]/30">

                      {/* TECH GLOW */}
                      <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[#D4AF37]/[0.05] blur-[70px]" />

                      {/* TECH HEADER */}
                      <div className="relative mb-5 flex items-center justify-between">

                        <div>
                          <p className="font-mono text-[10px] tracking-[0.25em] text-[#D4AF37]">
                            BUILT WITH
                          </p>

                          <h4 className="mt-1 text-lg font-semibold text-[#F1F0EC]">
                            Technologies Used
                          </h4>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/[0.07] text-[#D4AF37]">
                          <span className="font-mono text-sm">
                            {"</>"}
                          </span>
                        </div>
                      </div>

                      {/* TECHNOLOGY CHIPS */}
                      <div className="relative flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-xs text-[#B8BDC6] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/[0.08] hover:text-[#D4AF37]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* ================================= */}
                  {/* RIGHT COLUMN - PROJECT DETAILS */}
                  {/* ================================= */}

                  <div className="project-info flex flex-col">

                    {/* CATEGORY */}
                    <div className="mb-5 flex flex-wrap items-center gap-3">

                      <span className="font-mono text-xs tracking-widest text-[#D4AF37]">
                        {project.number}
                      </span>

                      <span className="h-px w-8 bg-[#D4AF37]/40" />

                      <span className="text-xs text-[#777F8C]">
                        {project.category}
                      </span>
                    </div>

                    {/* PROJECT TITLE */}
                    <h3 className="text-3xl font-bold tracking-tight text-[#F1F0EC] transition-colors duration-300 group-hover:text-[#D4AF37] sm:text-4xl lg:text-5xl">
                      {project.title}
                      <span className="text-[#D4AF37]">.</span>
                    </h3>

                    {/* SMALL DIVIDER */}
                    <div className="mt-5 mb-6 h-px w-full bg-gradient-to-r from-[#D4AF37]/40 via-white/10 to-transparent" />

                    {/* THREE INFORMATION PANELS */}
                    <div className="space-y-4">

                      {project.details.map((detail, index) => (
                        <div
                          key={detail.heading}
                          className="group/detail relative overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-5 transition-all duration-300 hover:border-[#D4AF37]/30 hover:bg-white/[0.045]"
                        >

                          {/* HOVER ACCENT */}
                          <div className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-[#D4AF37] transition-transform duration-500 group-hover/detail:scale-y-100" />

                          {/* DETAIL HEADER */}
                          <div className="mb-3 flex items-center gap-3">

                            <span className="font-mono text-[10px] tracking-widest text-[#D4AF37]">
                              0{index + 1}
                            </span>

                            <span className="h-px w-5 bg-[#D4AF37]/40" />

                            <h4 className="text-xs font-semibold uppercase tracking-[0.13em] text-[#E5C65A]">
                              {detail.heading}
                            </h4>

                          </div>

                          {/* DETAIL DESCRIPTION */}
                          <p className="text-sm leading-7 text-[#A0A5AD]">
                            {detail.description}
                          </p>

                        </div>
                      ))}

                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="mt-7 flex flex-wrap gap-3 justify-center">

                      {/* GITHUB */}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/github inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-[#E5E5E5] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/[0.08] hover:text-[#D4AF37]"
                      >
                        <FaGithub size={17} />

                        GitHub Code

                        <ArrowUpRight
                          size={15}
                          className="transition-transform duration-300 group-hover/github:-translate-y-1 group-hover/github:translate-x-1"
                        />
                      </a>

                      {/* LIVE PREVIEW */}
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/live inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3.5 text-sm font-semibold text-[#15130D] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E6C65C] hover:shadow-[0_10px_30px_rgba(212,175,55,0.2)]"
                      >
                        Live Preview

                        <ExternalLink
                          size={16}
                          className="transition-transform duration-300 group-hover/live:rotate-45"
                        />
                      </a>

                    </div>

                  </div>

                </div>

                {/* BOTTOM HOVER LINE */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#D4AF37] transition-all duration-700 group-hover:w-full" />

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default ProjectSection;