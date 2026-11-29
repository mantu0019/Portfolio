import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  MapPin,
  Send,
  Clock,
  Sparkles,
  BriefcaseBusiness,
} from "lucide-react";

import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import ParticleText from "./ParticleText";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_EMAIL = "mantukumar0019m@gmail.com";
const WHATSAPP_NUMBER = "917484932591";

const Contact = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const infoRef = useRef(null);
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "",
    budget: "",
    message: "",
  });

  // GSAP Scroll Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading Animation
      gsap.fromTo(
        headingRef.current,
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            toggleActions: "play reverse play reverse",
          },
        },
      );

      // Left Cards: Left to Right
      gsap.fromTo(
        infoRef.current.children,
        {
          x: -90,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: infoRef.current,
            start: "top 80%",
            toggleActions: "play reverse play reverse",
          },
        },
      );

      // Right Form: Right to Left
      gsap.fromTo(
        formRef.current,
        {
          x: 90,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 85%",
            toggleActions: "play reverse play reverse",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Generate Message
  const getMessage = () => {
    return `
Hello Mantu!

I am ${formData.name}.
Email: ${formData.email}

Project Type: ${formData.project}
Budget: ${formData.budget}

Project Details:
${formData.message}
    `;
  };

  // WhatsApp Handler
  const handleWhatsApp = (e) => {
    e.preventDefault();

    if (!e.currentTarget.form.reportValidity()) return;

    const message = encodeURIComponent(getMessage());

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  // Email Handler
  const handleEmail = (e) => {
    e.preventDefault();

    if (!e.currentTarget.form.reportValidity()) return;

    const subject = encodeURIComponent(`Project Inquiry - ${formData.project}`);

    const body = encodeURIComponent(getMessage());

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  // Contact Details
  const contactDetails = [
    {
      icon: Mail,
      title: "Email Me",
      value: CONTACT_EMAIL,
      link: `mailto:${CONTACT_EMAIL}`,
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Bihar, India",
      link: null,
    },
    {
      icon: Clock,
      title: "Availability",
      value: "Open for freelance projects",
      link: null,
    },
  ];

  // Input Styling
  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-[#D4AF37] focus:bg-white/[0.07] focus:shadow-[0_0_20px_rgba(212,175,55,0.08)]";

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden px-4 py-10 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div ref={headingRef} className="mb-14 text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#D4AF37]">
            <Sparkles size={14} />
            Get In Touch
          </span>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* LEFT SIDE */}
          <div ref={infoRef} className="flex flex-col gap-4">
            {/* Intro Card */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl sm:p-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                <MessageCircle size={24} />
              </div>

              <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl">
                Let's Talk About Your Project
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                I'm a MERN Stack Developer passionate about building modern,
                responsive and scalable web applications. Whether you need a
                website, web application or a custom solution, I'd love to hear
                from you.
              </p>

              <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-5">
                <span className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.7)]" />

                <span className="text-xs font-medium text-gray-400">
                  Available for new opportunities
                </span>
              </div>
            </div>

            {/* Contact Details */}
            <div className="grid gap-3">
              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                const content = (
                  <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/[0.04]">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#D4AF37] transition-all duration-300 group-hover:bg-[#D4AF37] group-hover:text-black">
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-gray-500">{item.title}</p>

                      <p className="mt-1 break-words text-sm font-medium text-gray-200">
                        {item.value}
                      </p>
                    </div>

                    {item.link && (
                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#D4AF37]"
                      />
                    )}
                  </div>
                );

                return item.link ? (
                  <a key={index} href={item.link}>
                    {content}
                  </a>
                ) : (
                  <div key={index}>{content}</div>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Connect With Me
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Find me on social platforms
                  </p>
                </div>

                <ArrowUpRight size={18} className="text-[#D4AF37]" />
              </div>

              <div className="flex gap-3">
                {/* GitHub */}
                <a
                  href="https://github.com/mantu0019"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]"
                >
                  <FaGithub size={20} />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/mantu-kumar-702015377/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]"
                >
                  <FaLinkedinIn size={20} />
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/johnny_blaze0019/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]"
                >
                  <FaInstagram size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - CONTACT FORM */}
          <div
            ref={formRef}
            className="rounded-3xl border border-white/10 bg-white/[0.035] p-5 shadow-[0_20px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:p-7 lg:p-8"
          >
            {/* Form Header */}
            <div className="mb-7 flex items-start   gap-4 border-b border-white/10 pb-6">
              <div>
                <span className="text-[11px] flex items-center font-bold uppercase tracking-[3px] text-[#D4AF37]">
                  Send a Message
                </span>
              </div>
            </div>

            {/* Form */}
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              {/* Name & Email */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    minLength={2}
                    maxLength={60}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    maxLength={254}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Project & Budget */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Project Type
                  </label>

                  <select
                    name="project"
                    value={formData.project}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value="" className="bg-[#181818]">
                      Select Project
                    </option>

                    <option
                      value="Website Development"
                      className="bg-[#181818]"
                    >
                      Website Development
                    </option>

                    <option
                      value="Full Stack Application"
                      className="bg-[#181818]"
                    >
                      Full Stack Application
                    </option>

                    <option
                      value="Frontend Development"
                      className="bg-[#181818]"
                    >
                      Frontend Development
                    </option>

                    <option
                      value="Backend Development"
                      className="bg-[#181818]"
                    >
                      Backend Development
                    </option>

                    <option value="Other" className="bg-[#181818]">
                      Other
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Project Budget
                  </label>

                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value="" className="bg-[#181818]">
                      Select Budget
                    </option>

                    <option value="Below ₹5,000" className="bg-[#181818]">
                      Below ₹5,000
                    </option>

                    <option value="₹5,000 - ₹15,000" className="bg-[#181818]">
                      ₹5,000 - ₹15,000
                    </option>

                    <option value="₹15,000 - ₹30,000" className="bg-[#181818]">
                      ₹15,000 - ₹30,000
                    </option>

                    <option value="₹30,000+" className="bg-[#181818]">
                      ₹30,000+
                    </option>

                    <option value="Not Decided" className="bg-[#181818]">
                      Not Decided
                    </option>
                  </select>
                </div>
              </div>

              {/* Project Details */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Project Details
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, requirements and goals..."
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={4}
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                {/* WhatsApp */}
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="group flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-[#E8C547] hover:shadow-[0_10px_30px_rgba(212,175,55,0.2)]"
                >
                  <MessageCircle size={19} />
                  Send via WhatsApp
                  <Send
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

                {/* Email */}
                <button
                  type="button"
                  onClick={handleEmail}
                  className="group flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-transparent px-5 py-3.5 text-sm font-semibold text-[#D4AF37] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D4AF37] hover:text-black hover:shadow-[0_10px_30px_rgba(212,175,55,0.15)]"
                >
                  <Mail size={19} />
                  Send via Email
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

    {/* Particle Text */}
<div className="relative mt-3 flex h-[150px] w-full items-center justify-center overflow-hidden text-white sm:mt-5 sm:h-[190px] md:h-[230px] lg:h-[270px] uppercase">
  <ParticleText
    text="MANTU KUSHWAHA"
    particleSize={2.2}
    density={4}
    color="currentColor"
    highlightColor="#ff5a36"
    highlightMode="motion"
    shape="circle"
    intro="gather"
    scatter={190}
    gatherDuration={1600}
    stagger={420}
    clickBurst
    burstStrength={1}
    pointerRepel={42}
    repelRadius={120}
    idleDrift={0.8}
    trigger="mount"
    fontSize="clamp(2rem, 9vw, 7rem)"
    fontWeight={800}
    fontFamily="inherit"
    glow
  />
</div>
    </section>
  );
};

export default Contact;
