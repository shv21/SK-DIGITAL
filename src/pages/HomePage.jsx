import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Code2,
  Globe,
  MessageCircle,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import SEO from '../components/SEO';
import HeroVisual from '../components/HeroVisual';
import Reveal from '../components/Reveal';
import ProjectMockup from '../components/ProjectMockup';
import TestimonialsSection from '../components/TestimonialsSection';
import WhyChooseSection from '../components/sections/WhyChooseSection';
import ServicesShowcase from '../components/sections/ServicesShowcase';
import TechStackTabs from '../components/sections/TechStackTabs';
import DeliveryProcess from '../components/sections/DeliveryProcess';
import SpecialistSolutions from '../components/sections/SpecialistSolutions';
import { BRAND_CONFIG } from '../config/brand';
import { PROJECTS } from '../data/projects';
import { TESTIMONIALS } from '../data/testimonials';

const CAPABILITY_STRIP = [
  { label: 'Website Development', icon: Globe },
  { label: 'Application Development', icon: Smartphone },
  { label: 'Digital Marketing', icon: TrendingUp },
  { label: 'SEO Optimization', icon: Search },
  { label: 'Business Automation', icon: Bot },
  { label: 'Custom Digital Solutions', icon: Code2 },
];

const TRUST_HIGHLIGHTS = [
  {
    title: 'Custom-Built Solutions',
    description: 'Every website and application is structured around your actual requirements.',
  },
  {
    title: 'Responsive Experiences',
    description: 'Consistent usability across mobile phones, tablets, laptops, and desktops.',
  },
  {
    title: 'Transparent Communication',
    description: 'Direct updates, realistic timelines, and clear scope with zero hidden surprises.',
  },
  {
    title: 'Client-Focused Delivery',
    description: 'Built for speed, clarity, and real business enquiries—not vanity metrics.',
  },
];

const COMMITMENT_ITEMS = [
  {
    title: 'Clear Communication',
    text: 'Work directly with Shubham Kumar from discovery through launch with timely, plain-language updates.',
  },
  {
    title: 'Transparent Project Scope',
    text: 'Every feature, milestone, and deliverable is documented upfront before development begins.',
  },
  {
    title: 'Requirement-Based Solutions',
    text: 'Recommendations tailored to your business stage and goals—without unnecessary complexity.',
  },
  {
    title: 'Agreed Deliverables & Handover',
    text: 'Clean deployment, source ownership, and agreed post-launch maintenance support.',
  },
];

const RIGHT_FIT_POINTS = [
  'Clear communication',
  'Transparent project scope',
  'Requirement-based solutions',
  'Direct collaboration',
  'Agreed deliverables',
];

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <>
      <SEO
        title=""
        description="SK Digital Technologies builds custom websites, mobile applications, SEO, and digital marketing solutions for businesses across India."
        path="/"
      />

      {/* SECTION 02 — ENTERPRISE TWO-COLUMN HERO */}
      <section className="bg-white pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
                Your Digital Growth Partner
              </span>

              <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-[#0B1730] sm:text-5xl lg:text-[3.25rem]">
                Websites, Apps &amp; Digital Solutions Built for Your Business.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                We help businesses establish and grow their digital presence through professional
                website development, application development and strategic digital marketing
                solutions.
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
                >
                  Get a Free Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0B1730] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  Submit Your Project
                </Link>
              </div>

              <p className="text-xs font-medium text-slate-500 sm:text-sm">
                Let&apos;s turn your ideas into practical digital solutions.
              </p>
            </motion.div>

            <div className="lg:col-span-6">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — BUSINESS CAPABILITY STRIP */}
      <section className="border-y border-slate-200 bg-[#F5F7FB] py-8" aria-label="Core capabilities">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-[0.16em] text-[#142B52]">
            Digital Solutions for Businesses with Big Ideas.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CAPABILITY_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="flex items-center justify-center gap-2.5 rounded-lg border border-slate-200/80 bg-white px-3.5 py-3 text-center shadow-xs"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <span className="text-xs font-semibold text-[#0B1730]">{item.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* SECTION 04 — WHY WORK WITH SK DIGITAL? (8-FEATURE GRID) */}
      <WhyChooseSection />

      {/* SECTION 05 — TRUSTED HANDS & QUALITATIVE HIGHLIGHTS */}
      <section className="bg-[#0B1730] py-20 text-white sm:py-24" aria-labelledby="trusted-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Dependable Partnership
              </span>
              <h2 id="trusted-heading" className="text-3xl font-extrabold sm:text-4xl">
                Your Digital Projects in Trusted Hands.
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                &ldquo;We believe reliable digital work comes from listening carefully, planning
                honestly, and writing clean code that serves your customers without friction.&rdquo;
              </p>
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                {BRAND_CONFIG.ownerName} • {BRAND_CONFIG.brandName}
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
              {TRUST_HIGHLIGHTS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="h-full rounded-xl border border-white/10 bg-[#142B52]/75 p-6">
                    <span className="inline-block h-1.5 w-8 rounded-full bg-[#F59E0B]" />
                    <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — OUR DIGITAL SERVICES (INTERACTIVE SHOWCASE) */}
      <ServicesShowcase />

      {/* SECTION 07 — TECHNOLOGIES BEHIND OUR SOLUTIONS (INTERACTIVE TABS) */}
      <TechStackTabs />

      {/* SECTION 08 — FEATURED PROJECTS / CASE STUDIES */}
      <section className="bg-[#F5F7FB] py-20 sm:py-24" aria-labelledby="solutions-built-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                Case Studies &amp; Concepts
              </span>
              <h2
                id="solutions-built-heading"
                className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-4xl"
              >
                Solutions We&apos;ve Built.
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Explore selected digital projects and the solutions behind them. Demonstration
                concepts are clearly labeled.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1730] hover:border-[#2563EB] hover:text-[#2563EB]"
            >
              View All Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-12 space-y-12">
            {featuredProjects.map((project, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <Reveal key={project.slug}>
                  <article className="grid items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-10">
                    <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}>
                      <ProjectMockup project={project} size="md" />
                    </div>

                    <div
                      className={`lg:col-span-6 space-y-4 ${
                        reverse ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#2563EB]">
                          {project.category}
                        </span>
                        {project.isDemo && (
                          <span className="rounded-md bg-amber-50 px-2.5 py-1 text-xs font-semibold text-[#B45309]">
                            {project.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="text-2xl font-extrabold text-[#0B1730]">{project.title}</h3>
                      <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                        {project.shortDescription}
                      </p>

                      <div className="rounded-xl bg-[#F5F7FB] p-4 space-y-2 text-xs text-slate-700">
                        <div>
                          <strong className="text-[#0B1730]">Objective: </strong>
                          {project.objectives[0]}
                        </div>
                        <div>
                          <strong className="text-[#0B1730]">Solution: </strong>
                          {project.solution}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2">
                        <Link
                          to={`/portfolio/${project.slug}`}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                        >
                          View Case Study
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 09 — CLIENT FEEDBACK OR OUR COMMITMENT */}
      {TESTIMONIALS && TESTIMONIALS.length > 0 ? (
        <TestimonialsSection />
      ) : (
        <section className="bg-white py-20 sm:py-24" aria-labelledby="commitment-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                Working Standards
              </span>
              <h2
                id="commitment-heading"
                className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-4xl"
              >
                Our Commitment
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Every engagement is guided by clear expectations, honest communication, and
                accountable delivery.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {COMMITMENT_ITEMS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="h-full rounded-xl border border-slate-200 bg-[#F5F7FB] p-6">
                    <Sparkles className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
                    <h3 className="mt-4 text-lg font-bold text-[#0B1730]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 10 — OUR PROJECT DELIVERY PROCESS (4 STEPS) */}
      <DeliveryProcess />

      {/* SECTION 11 — SPECIALIST SOLUTIONS */}
      <SpecialistSolutions />

      {/* SECTION 12 — WHY START A PROJECT WITH US? */}
      <section className="bg-[#F5F7FB] py-20 sm:py-24" aria-labelledby="right-fit-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                Think We&apos;re the Right Fit?
              </span>
              <h2
                id="right-fit-heading"
                className="text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-4xl"
              >
                Let&apos;s Find the Right Digital Solution for Your Business.
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Every project begins with understanding your goals. Let&apos;s discuss your
                requirements and identify a practical approach.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  Discuss Your Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ul className="space-y-3 rounded-xl bg-[#F5F7FB] p-6 border border-slate-200/80">
                {RIGHT_FIT_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-sm font-semibold text-[#0B1730]">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13 — FINAL CONVERSION CTA */}
      <section className="bg-[#0B1730] py-20 text-white" aria-labelledby="final-cta-heading">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
            {BRAND_CONFIG.tagline}
          </span>
          <h2 id="final-cta-heading" className="mt-4 text-3xl font-extrabold sm:text-5xl">
            Ready to Take Your Business Digital?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Tell us what you want to build. We&apos;ll discuss your requirements and help you plan
            the next step.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
            >
              Get a Free Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={BRAND_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
