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
    description:
      "DevMate is a collaborative platform built to bring developers together and make teamwork effortless. Developed using React, Redux Toolkit, Node.js, Express.js, Socket.io, and Tailwind CSS, it offers real-time messaging, friend connections, and collaborative project workspaces. It also features AI-powered code generation, allowing developers to generate frontend and backend code directly through simple prompts such as '@ai create express server'.",
    technologies: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "Tailwind CSS",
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
    description:
      "A modern URL shortening application developed using the MERN stack. It converts lengthy web addresses into short, clean, and shareable links. Whenever someone visits a generated short URL, the application automatically redirects them to the original destination. The platform focuses on simplicity, performance, and a smooth user experience while making link sharing and management effortless.",
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "REST API"],
    github: "https://github.com/mantu0019/2_url-shortner",
    live: "https://two-url-shortner-1.onrender.com/",
  },

  {
    title: "JobPilot",
    number: "03",
    category: "AI-Powered Career Assistant",
    image: "/jobpilot.png",
    description:
      "JobPilot is an AI-powered career assistant designed to help candidates prepare for their dream jobs. Users can upload their resumes, provide a job description, and enter their skills to receive a personalized 10-day preparation roadmap. The platform also generates an improved, job-specific resume based on the recommended roadmap, helping candidates align their skills and professional profiles with their target roles.",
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
            },
          );

          // PROJECT ANIMATIONS
          gsap.utils.toArray(".project-row").forEach((row, index) => {
            const image = row.querySelector(".project-visual");
            const content = row.querySelector(".project-info");

            const isReverse = index % 2 !== 0;

            const distance = desktop ? 120 : 40;

            const imageDirection = isReverse ? 1 : -1;
            const textDirection = isReverse ? -1 : 1;

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: row,
                start: "top 85%",
                toggleActions: "play reverse play reverse",
              },
            });

            // IMAGE SLIDE ANIMATION
            tl.fromTo(
              image,
              {
                x: imageDirection * distance,
                autoAlpha: 0,
                scale: 0.9,
                filter: "blur(12px)",
              },
              {
                x: 0,
                autoAlpha: 1,
                scale: 1,
                filter: "blur(0px)",
                duration: 1.2,
                ease: "power4.out",
              },
            );

            // TEXT SMOOTH REVEAL
            tl.fromTo(
              content.children,
              {
                x: textDirection * (desktop ? 70 : 25),
                y: 25,
                autoAlpha: 0,
                filter: "blur(10px)",
              },
              {
                x: 0,
                y: 0,
                autoAlpha: 1,
                filter: "blur(0px)",
                duration: 0.85,
                stagger: 0.12,
                ease: "power3.out",
              },
              "-=0.85",
            );
          });
        },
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
      {/* Background Glow */}
      <div className=" pointer-events-none absolute left-[-150px] top-40 h-80 w-80 rounded-full bg-[#D4AF37]/[0.06] blur-[130px]" />

      <div className="pointer-events-none absolute right-[-150px] top-[60%] h-80 w-80 rounded-full bg-[#D4AF37]/[0.05] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="projects-heading mb-14 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-[#F1F0EC] sm:text-5xl md:text-6xl">
            <span className="relative inline-block  text-white bg-clip-text text-transparent uppercase tracking-[0.18em] font-extrabold drop-shadow-[0_0_18px_rgba(212,175,55,0.2)]">
              Projects
              <span className="absolute -bottom-2 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#D4AF37] to-transparent transition-transform duration-500 group-hover:scale-x-100" />
            </span>{" "}
          </h2>
        </div>

        {/* Projects */}
        <div className="space-y-12 lg:space-y-16">
          {projects.map((project, index) => {
            const reverse = index % 2 !== 0;

            return (
              <article
                key={project.title}
                className="project-row group relative"
              >
                {/* Glass Card */}
                <div className="relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-white/[0.025] p-4 shadow-[0_25px_80px_rgba(0,0,0,0.2)] backdrop-blur-2xl transition-all duration-500 hover:border-[#D4AF37]/30 hover:bg-white/[0.04] sm:p-6 lg:p-8">
                  {/* Glow */}
                  <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-[#D4AF37]/[0.04] blur-[100px] transition-all duration-700 group-hover:bg-[#D4AF37]/[0.10]" />

                  <div
                    className={`relative grid items-center gap-7 lg:grid-cols-2 lg:gap-12 ${
                      reverse ? "lg:[&>.project-visual]:order-2" : ""
                    }`}
                  >
                    {/* IMAGE */}
                    <div className="project-visual opacity-0">
                      <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                        <img
                          src={project.image}
                          alt={`${project.title} website preview`}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-40" />

                        {/* Project Number */}
                        <div className="absolute left-5 top-5 rounded-lg border border-white/10 bg-black/40 px-4 py-2 font-mono text-xs text-white backdrop-blur-xl">
                          PROJECT_{project.number}
                        </div>

                        {/* Featured Label */}
                        <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs text-white/90 backdrop-blur-xl">
                          <span className="h-2 w-2 animate-pulse rounded-full bg-[#D4AF37]" />
                          Featured Project
                        </div>

                        {/* Hover Icon */}
                        <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-xl transition-all duration-500 group-hover:rotate-45 group-hover:border-[#D4AF37]/50 group-hover:text-[#D4AF37]">
                          <ArrowUpRight size={20} />
                        </div>
                      </div>
                    </div>

                    {/* DESCRIPTION */}
                    <div
                      className={`project-info flex flex-col ${
                        reverse ? "lg:order-1" : ""
                      }`}
                    >
                      {/* Category */}
                      <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs tracking-widest text-[#D4AF37]">
                          {project.number}
                        </span>

                        <span className="h-px w-8 bg-[#D4AF37]/40" />

                        <span className="text-xs text-[#777F8C]">
                          {project.category}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-3xl font-bold tracking-tight text-[#F1F0EC] transition-colors duration-300 group-hover:text-[#D4AF37] sm:text-4xl lg:text-5xl">
                        {project.title}
                        <span className="text-[#D4AF37]">.</span>
                      </h3>

                      {/* Description */}
                      <p className="mt-5 text-sm leading-8 text-[#A0A5AD] sm:text-base">
                        {project.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="mt-6">
                        <p className="mb-3 font-mono text-[10px] tracking-[0.25em] text-[#686D79]">
                          TECHNOLOGIES USED
                        </p>

                        <div className="flex flex-wrap gap-2">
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

                      {/* Buttons */}
                      <div className="mt-7 flex flex-wrap gap-3">
                        {/* GitHub */}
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

                        {/* Live Preview */}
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

                  {/* Bottom Hover Line */}
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#D4AF37] transition-all duration-700 group-hover:w-full" />
                </div>
              </article>
            );
          })}
        </div>

        {/* Footer */}
      </div>
    </section>
  );
}

export default ProjectSection;
