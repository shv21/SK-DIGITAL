import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from 'lucide-react';
import SEO from '../components/SEO';
import HeroVisual from '../components/HeroVisual';
import Reveal from '../components/Reveal';
import ServiceIcon from '../components/ServiceIcon';
import ProjectMockup from '../components/ProjectMockup';
import ContactForm from '../components/ContactForm';
import TestimonialsSection from '../components/TestimonialsSection';
import { BRAND_CONFIG } from '../config/brand';
import { SERVICES } from '../data/services';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import { INSIGHTS } from '../data/insights';

const COLLABORATION_PRINCIPLES = [
  {
    num: '01',
    title: 'Thoughtful Planning',
    text: 'Every build begins with understanding your audience, goals, and practical scope.',
  },
  {
    num: '02',
    title: 'Clear Communication',
    text: 'Direct, jargon-free updates with Shubham Kumar from kickoff to handover.',
  },
  {
    num: '03',
    title: 'Custom Solutions',
    text: 'Interfaces and campaigns tailored around your business rather than rigid templates.',
  },
  {
    num: '04',
    title: 'Transparent Execution',
    text: 'Clear deliverables, honest timelines, and full ownership of your digital assets.',
  },
  {
    num: '05',
    title: 'Quality-Focused Delivery',
    text: 'Tested across devices for speed, accessibility, and dependable usability.',
  },
];

const WORK_STAGES = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand the business, objectives, and customer requirements.',
  },
  {
    step: '02',
    title: 'Strategize',
    description: 'Define the project scope, architecture, and practical solution.',
  },
  {
    step: '03',
    title: 'Design',
    description: 'Create the user experience, typography, and visual direction.',
  },
  {
    step: '04',
    title: 'Build',
    description: 'Develop the website, application, or digital marketing system.',
  },
  {
    step: '05',
    title: 'Deliver',
    description: 'Test thoroughly, launch cleanly, and hand over with support.',
  },
];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const leadProject = filteredProjects[0];
  const secondaryProjects = filteredProjects.slice(1);
  const activeService = SERVICES[activeServiceIndex] || SERVICES[0];

  return (
    <>
      <SEO
        title=""
        description="SK Digital Technologies (Shubham Kumar Digital Services) creates websites, mobile applications, SEO, and digital marketing experiences for businesses across India."
        path="/"
      />

      {/* 1. HERO — IMMERSIVE CREATIVE INTRODUCTION */}
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden bg-[#0B1730] py-16 text-white sm:py-24">
        <div className="bg-grid-pattern-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-7"
            >
              <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
                <span>{BRAND_CONFIG.brandName}</span>
              </div>

              <h1 className="text-5xl font-extrabold leading-[0.98] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.5rem]">
                Build.
                <br />
                Promote.
                <br />
                <span className="text-[#2563EB]">Grow.</span>
              </h1>

              <p className="text-xl font-semibold leading-snug text-slate-100 sm:text-2xl">
                We create digital experiences that help businesses move forward.
              </p>

              <p className="max-w-lg text-base leading-relaxed text-slate-300">
                From websites and applications to digital marketing and growth strategies, we help
                businesses build meaningful digital experiences.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contact"
                  className="group inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#1D4ED8]"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/portfolio"
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Explore Our Work
                </Link>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SELECTED WORK — VISUALLY DOMINANT EDITORIAL SHOWCASE */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="selected-work-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                Portfolio
              </span>
              <h2
                id="selected-work-heading"
                className="mt-2 text-4xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl"
              >
                Selected Work
              </h2>
              <p className="mt-3 text-base text-slate-600 sm:text-lg">
                Digital experiences designed to make an impact.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter selected work">
              {PROJECT_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={active}
                    className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                      active
                        ? 'bg-[#0B1730] text-white'
                        : 'bg-[#F5F7FB] text-slate-700 hover:bg-slate-200/70'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Lead Full-Width Editorial Project */}
          {leadProject && (
            <Reveal className="mt-12">
              <article className="grid items-center gap-8 border-b border-slate-200 pb-14 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                  <Link to={`/portfolio/${leadProject.slug}`} className="block">
                    <ProjectMockup project={leadProject} size="lg" />
                  </Link>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                      {leadProject.category}
                    </span>
                    {leadProject.isDemo && (
                      <span className="rounded-full bg-amber-50 px-3 py-0.5 text-xs font-semibold text-[#B45309]">
                        {leadProject.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-extrabold tracking-tight text-[#0B1730] sm:text-3xl">
                    <Link
                      to={`/portfolio/${leadProject.slug}`}
                      className="hover:text-[#2563EB] transition-colors"
                    >
                      {leadProject.title}
                    </Link>
                  </h3>

                  <p className="text-base leading-relaxed text-slate-600">
                    {leadProject.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {leadProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Link
                      to={`/portfolio/${leadProject.slug}`}
                      className="group inline-flex items-center gap-2 text-sm font-bold text-[#0B1730] hover:text-[#2563EB]"
                    >
                      <span>View Project</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* Secondary Asymmetrical Two-Column Editorial Projects */}
          {secondaryProjects.length > 0 && (
            <div className="mt-14 grid gap-12 md:grid-cols-2 lg:gap-14">
              {secondaryProjects.map((project, index) => (
                <Reveal
                  key={project.slug}
                  delay={index * 0.06}
                  className={index % 2 === 1 ? 'md:mt-10' : ''}
                >
                  <article className="space-y-5">
                    <Link to={`/portfolio/${project.slug}`} className="block">
                      <ProjectMockup project={project} size="md" />
                    </Link>

                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                          {project.category}
                        </span>
                        {project.isDemo && (
                          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-[#B45309]">
                            {project.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-extrabold tracking-tight text-[#0B1730] sm:text-2xl">
                        <Link
                          to={`/portfolio/${project.slug}`}
                          className="hover:text-[#2563EB] transition-colors"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                        {project.shortDescription}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-[#F5F7FB] px-2.5 py-1 text-xs font-medium text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2">
                        <Link
                          to={`/portfolio/${project.slug}`}
                          className="group inline-flex items-center gap-2 text-sm font-bold text-[#0B1730] hover:text-[#2563EB]"
                        >
                          <span>View Project</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          <div className="mt-14 text-center">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-7 py-3.5 text-sm font-semibold text-[#0B1730] transition-colors hover:bg-[#0B1730] hover:text-white hover:border-[#0B1730]"
            >
              View All Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. BUILT THROUGH COLLABORATION — TRUST & WORKING PRINCIPLES */}
      <section className="bg-[#F5F7FB] py-20 sm:py-24" aria-labelledby="collaboration-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                Working Principles
              </span>
              <h2
                id="collaboration-heading"
                className="text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-4xl"
              >
                Built Through Collaboration.
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                We partner closely with founders and growing businesses across India—combining
                structured engineering with direct, accountable communication.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
              {COLLABORATION_PRINCIPLES.map((item) => (
                <div
                  key={item.num}
                  className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="text-xs font-bold tracking-widest text-[#F59E0B] sm:col-span-2">
                    {item.num}
                  </span>
                  <h3 className="text-base font-bold text-[#0B1730] sm:col-span-4">{item.title}</h3>
                  <p className="text-sm text-slate-600 sm:col-span-6">{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. WHAT WE DO — LARGE NUMBERED EDITORIAL SERVICES */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="what-we-do-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              Capabilities
            </span>
            <h2
              id="what-we-do-heading"
              className="text-4xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl"
            >
              What We Do
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              We bring together design, development and digital marketing to help businesses
              establish and grow their digital presence.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Numbered Editorial List */}
            <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
              {SERVICES.map((service, index) => {
                const isActive = index === activeServiceIndex;
                const num = String(index + 1).padStart(2, '0');
                return (
                  <div
                    key={service.slug}
                    onMouseEnter={() => setActiveServiceIndex(index)}
                    className={`group py-5 transition-colors ${
                      isActive ? 'bg-[#F5F7FB]/70 px-4 -mx-4 rounded-xl' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveServiceIndex(index)}
                        className="flex flex-1 items-baseline gap-4 text-left sm:gap-6"
                      >
                        <span
                          className={`text-sm font-bold tracking-wider transition-colors ${
                            isActive ? 'text-[#2563EB]' : 'text-slate-400'
                          }`}
                        >
                          {num}
                        </span>
                        <span
                          className={`text-xl font-extrabold tracking-tight transition-colors sm:text-2xl ${
                            isActive ? 'text-[#0B1730]' : 'text-slate-700 group-hover:text-[#0B1730]'
                          }`}
                        >
                          {service.title}
                        </span>
                      </button>

                      <Link
                        to={`/services/${service.slug}`}
                        aria-label={`Explore ${service.title}`}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#0B1730] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>

                    {/* Mobile / Inline Expandable Description */}
                    {isActive && (
                      <div className="mt-3 pl-8 sm:pl-11 lg:hidden">
                        <p className="text-sm leading-relaxed text-slate-600">
                          {service.shortDescription}
                        </p>
                        <Link
                          to={`/services/${service.slug}`}
                          className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]"
                        >
                          Explore Service <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Sticky Editorial Detail Panel on Desktop */}
            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
              <div className="rounded-3xl bg-[#0B1730] p-8 text-white shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563EB] text-white">
                    <ServiceIcon name={activeService.iconName} className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#F59E0B]">
                    {activeService.category}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-extrabold">{activeService.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {activeService.shortDescription}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {activeService.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    to={`/services/${activeService.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B1730] transition-colors hover:bg-[#F59E0B]"
                  >
                    Explore {activeService.title}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ABOUT — TECHNOLOGY WITH PURPOSE */}
      <section className="bg-[#F5F7FB] py-20 sm:py-28" aria-labelledby="purpose-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                About Us
              </span>
              <h2
                id="purpose-heading"
                className="text-4xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl"
              >
                Technology With Purpose.
              </h2>
              <p className="text-lg font-medium leading-relaxed text-[#142B52]">
                We believe digital experiences should do more than look good. They should solve real
                problems, communicate clearly and help businesses move forward.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                Led by {BRAND_CONFIG.ownerName} in {BRAND_CONFIG.location},{' '}
                {BRAND_CONFIG.brandName} operates as an independent digital solutions provider
                serving businesses across {BRAND_CONFIG.serviceArea}. Every project is built with
                direct accountability, clean architecture, and a focus on your real goals.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B1730] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
                >
                  Our Story &amp; Approach
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                {BRAND_CONFIG.founderPhotoSrc ? (
                  <img
                    src={BRAND_CONFIG.founderPhotoSrc}
                    alt={BRAND_CONFIG.ownerName}
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B1730] to-[#142B52] p-8 text-center text-white">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
                      <User className="h-10 w-10 text-[#F59E0B]" aria-hidden="true" />
                    </div>
                    <div className="mt-4 text-xl font-bold">{BRAND_CONFIG.ownerName}</div>
                    <div className="mt-1 text-xs font-medium text-blue-200">
                      {BRAND_CONFIG.businessModel}
                    </div>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <MapPin className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    {BRAND_CONFIG.location}
                  </span>
                  <span className="font-semibold text-[#0B1730]">
                    Service Area: {BRAND_CONFIG.serviceArea}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. HOW WE WORK — 5 EDITORIAL STAGES */}
      <section className="bg-[#0B1730] py-20 text-white sm:py-28" aria-labelledby="how-we-work-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
              Process
            </span>
            <h2
              id="how-we-work-heading"
              className="text-3xl font-extrabold tracking-tight sm:text-5xl"
            >
              From First Conversation to Final Experience.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {WORK_STAGES.map((stage, index) => (
              <Reveal key={stage.step} delay={index * 0.05}>
                <div className="flex h-full flex-col justify-between border-t border-white/20 pt-6">
                  <div>
                    <span className="text-xs font-bold tracking-[0.2em] text-[#F59E0B]">
                      {stage.step}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-white">{stage.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {stage.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INSIGHTS / JOURNAL — IDEAS FOR A DIGITAL WORLD */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="insights-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                Insights &amp; Journal
              </span>
              <h2
                id="insights-heading"
                className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl"
              >
                Ideas for a Digital World.
              </h2>
            </div>
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1730] hover:text-[#2563EB]"
            >
              All Articles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {INSIGHTS.map((article, index) => (
              <Reveal key={article.slug} delay={index * 0.05}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F5F7FB]/60 p-6 transition-all hover:border-[#2563EB]/40 hover:bg-white hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-[#2563EB]">
                      <span>{article.category}</span>
                      <span className="text-slate-400">{article.readTime}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold leading-snug text-[#0B1730] group-hover:text-[#2563EB] transition-colors">
                      <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{article.excerpt}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/70">
                    <Link
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B1730] group-hover:text-[#2563EB]"
                    >
                      Read Article
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Testimonials (hidden when empty) */}
      <TestimonialsSection />

      {/* 8. CONTACT — START A PROJECT */}
      <section className="bg-[#F5F7FB] py-20 sm:py-28" aria-labelledby="start-project-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                Start a Project
              </span>
              <h2
                id="start-project-heading"
                className="text-4xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl"
              >
                Have Something in Mind?
              </h2>
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                Let&apos;s turn your business requirements into a thoughtful digital solution.
              </p>

              <div className="space-y-3 pt-2">
                <a
                  href={BRAND_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-[#0B1730] px-5 py-4 text-white transition-colors hover:bg-[#142B52]"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold">
                    <MessageCircle className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
                    Chat on WhatsApp
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-300" aria-hidden="true" />
                </a>

                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 text-[#0B1730] transition-colors hover:border-[#2563EB]/40"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold">
                    <Phone className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                    Call {BRAND_CONFIG.phoneDisplay}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
