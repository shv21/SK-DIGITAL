import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Smartphone,
  Sparkles,
  User,
  Wrench,
} from 'lucide-react';
import SEO from '../components/SEO';
import HeroVisual from '../components/HeroVisual';
import Reveal from '../components/Reveal';
import ServiceIcon from '../components/ServiceIcon';
import ProjectMockup from '../components/ProjectMockup';
import FaqAccordion from '../components/FaqAccordion';
import ContactForm from '../components/ContactForm';
import TestimonialsSection from '../components/TestimonialsSection';
import { BRAND_CONFIG } from '../config/brand';
import { SERVICES } from '../data/services';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import { FAQS } from '../data/faqs';

const TRUST_PILLARS = [
  { label: 'Custom Digital Solutions', icon: Sparkles },
  { label: 'Mobile-Responsive Development', icon: Smartphone },
  { label: 'Transparent Communication', icon: MessageCircle },
  { label: 'Structured Project Delivery', icon: Layers },
  { label: 'Support and Maintenance', icon: Wrench },
];

const WHY_CHOOSE_POINTS = [
  'Solutions tailored to business requirements',
  'Clear, direct communication with the developer',
  'Modern, maintainable technology stack',
  'Responsive design across mobile, tablet, and desktop',
  'Focus on loading speed and practical performance',
  'Transparent project scope and milestone clarity',
  'Reliable, structured delivery process',
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery',
    description: "Understand the client's business, objectives, target audience, and requirements.",
  },
  {
    step: '02',
    title: 'Planning',
    description: 'Define the project scope, features, timeline, and technical approach.',
  },
  {
    step: '03',
    title: 'Design',
    description: 'Create a clean, professional user interface and intuitive user experience.',
  },
  {
    step: '04',
    title: 'Development',
    description: 'Build and integrate the required frontend, backend, and marketing tools.',
  },
  {
    step: '05',
    title: 'Testing',
    description: 'Test responsiveness, performance, form functionality, and usability.',
  },
  {
    step: '06',
    title: 'Delivery',
    description: 'Deploy the project and provide the agreed handover and ongoing support.',
  },
];

const TECH_STACK = [
  { name: 'HTML5', role: 'Semantic Markup' },
  { name: 'CSS3', role: 'Modern Styling' },
  { name: 'JavaScript', role: 'Interactive Logic' },
  { name: 'React', role: 'Frontend UI' },
  { name: 'Tailwind CSS', role: 'Design Systems' },
  { name: 'Node.js', role: 'Server Runtime' },
  { name: 'Express.js', role: 'REST APIs' },
  { name: 'MongoDB', role: 'Database' },
  { name: 'Firebase', role: 'Cloud & Auth' },
  { name: 'REST APIs', role: 'Integrations' },
  { name: 'Git & GitHub', role: 'Version Control' },
];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <>
      <SEO
        title=""
        description="SK Digital Technologies (Shubham Kumar Digital Services) builds custom websites, mobile applications, SEO, and digital marketing solutions for businesses across India."
        path="/"
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5F7FB] via-white to-white pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#142B52]">
                <span className="h-2 w-2 rounded-full bg-[#F59E0B]" aria-hidden="true" />
                {BRAND_CONFIG.tagline}
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                Build a Stronger Digital Presence.{' '}
                <span className="text-[#2563EB]">Grow Your Business.</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                We create professional websites, mobile applications and digital marketing
                solutions that help businesses establish their online presence and reach more
                customers.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8] hover:shadow"
                >
                  Get a Free Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/portfolio"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1730] transition-colors hover:bg-slate-50"
                >
                  Explore Our Work
                </Link>

                <a
                  href={BRAND_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0B1730] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#142B52]"
                >
                  <MessageCircle className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST & CREDIBILITY STRIP */}
      <section className="border-y border-slate-200/80 bg-[#0B1730] py-6 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TRUST_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10"
                >
                  <Icon className="h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span className="text-sm font-medium text-slate-100">{item.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section className="bg-white py-18 sm:py-24" aria-labelledby="services-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                What We Deliver
              </span>
              <h2
                id="services-heading"
                className="mt-2 text-3xl font-extrabold text-[#0B1730] sm:text-4xl"
              >
                Digital Solutions Designed Around Your Business
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                From building your online presence to promoting your brand, explore digital
                solutions designed to support your business goals.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <Reveal key={service.slug} delay={Math.min(index * 0.04, 0.24)}>
                <article
                  className={`group flex h-full flex-col justify-between rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                    service.featured
                      ? 'border-blue-200/80 bg-[#F5F7FB]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1730] text-white transition-colors group-hover:bg-[#2563EB]">
                        <ServiceIcon name={service.iconName} className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200/80">
                        {service.category}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-[#0B1730]">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.shortDescription}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-200/70 pt-4">
                      {service.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2 text-xs font-medium text-slate-700"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] group-hover:text-[#1D4ED8]"
                    >
                      Explore Service
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PORTFOLIO / FEATURED PROJECTS */}
      <section className="bg-[#F5F7FB] py-18 sm:py-24" aria-labelledby="portfolio-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                Our Work &amp; Concepts
              </span>
              <h2
                id="portfolio-heading"
                className="mt-2 text-3xl font-extrabold text-[#0B1730] sm:text-4xl"
              >
                Featured Projects &amp; Case Studies
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Explore structured demonstration concepts and architectures showing how we solve
                real business challenges across web, apps, SEO, and marketing.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              View Full Portfolio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          {/* Category Filters */}
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-[#0B1730] text-white shadow-sm'
                      : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.slug} delay={Math.min(index * 0.05, 0.2)}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
                  <div className="p-4 pb-0">
                    <ProjectMockup project={project} compact />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-[#2563EB]">
                          {project.category}
                        </span>
                        {project.isDemo && (
                          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-[#B45309]">
                            {project.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 text-lg font-bold text-[#0B1730]">{project.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {project.shortDescription}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-4">
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                      >
                        View Project
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="bg-white py-18 sm:py-24" aria-labelledby="why-choose-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                Working Principles
              </span>
              <h2
                id="why-choose-heading"
                className="text-3xl font-extrabold text-[#0B1730] sm:text-4xl"
              >
                Your Ideas. Our Digital Expertise.
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Working directly with an independent developer and digital consultant means zero
                agency layers, clear accountability, and solutions built around your actual
                business stage.
              </p>

              <ul className="space-y-3 pt-2">
                {WHY_CHOOSE_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-[#172033] sm:text-base">{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="rounded-3xl bg-[#0B1730] p-7 text-white shadow-xl sm:p-9">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB]">
                    <ShieldCheck className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
                      Direct Collaboration
                    </div>
                    <h3 className="text-lg font-bold">Transparent Scope, Clear Execution</h3>
                  </div>
                </div>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <div className="text-sm font-bold text-white">Single Point of Contact</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      Communicate directly with {BRAND_CONFIG.ownerName} from discovery through
                      deployment.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <div className="text-sm font-bold text-white">Documented Deliverables</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      Every feature, timeline milestone, and handover item is agreed upfront.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <div className="text-sm font-bold text-white">Performance &amp; Mobile First</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      Engineered for fast loading and clean usability on everyday smartphones.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <div className="text-sm font-bold text-white">Pan-India Remote Support</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      Based in Banda, UP, serving businesses reliably across {BRAND_CONFIG.serviceArea}.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. OUR WORKING PROCESS */}
      <section
        className="bg-[#0B1730] py-18 text-white sm:py-24 relative overflow-hidden"
        aria-labelledby="process-heading"
      >
        <div className="bg-grid-pattern-dark pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
              How We Work
            </span>
            <h2 id="process-heading" className="mt-2 text-3xl font-extrabold sm:text-4xl">
              A Structured 6-Step Delivery Process
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Every project follows a clear sequence so you always know what is happening now and
              what comes next.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.05}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#142B52]/70 p-6 backdrop-blur-sm">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB] text-sm font-extrabold text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TECHNOLOGY STACK */}
      <section className="bg-white py-18 sm:py-20" aria-labelledby="tech-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
              Technology Stack
            </span>
            <h2 id="tech-heading" className="mt-2 text-3xl font-extrabold text-[#0B1730] sm:text-4xl">
              Reliable Tools for Modern Builds
            </h2>
            <p className="mt-3 text-base text-slate-600">
              We build with proven, maintainable web technologies suited to your project scope.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {TECH_STACK.map((tech, index) => (
              <Reveal key={tech.name} delay={Math.min(index * 0.03, 0.2)}>
                <div className="flex flex-col items-start rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 transition-colors hover:border-[#2563EB]/40 hover:bg-white">
                  <Code2 className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                  <span className="mt-3 text-sm font-bold text-[#0B1730]">{tech.name}</span>
                  <span className="text-xs text-slate-500">{tech.role}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. ABOUT SECTION */}
      <section className="bg-[#F5F7FB] py-18 sm:py-24" aria-labelledby="about-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                {BRAND_CONFIG.founderPhotoSrc ? (
                  <img
                    src={BRAND_CONFIG.founderPhotoSrc}
                    alt={BRAND_CONFIG.ownerName}
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B1730] to-[#142B52] p-6 text-center text-white">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
                      <User className="h-10 w-10 text-[#F59E0B]" aria-hidden="true" />
                    </div>
                    <div className="mt-4 text-lg font-bold">{BRAND_CONFIG.ownerName}</div>
                    <div className="text-xs font-medium text-blue-200">
                      Founder — {BRAND_CONFIG.brandName}
                    </div>
                  </div>
                )}
                <div className="mt-5 flex items-center justify-between text-xs text-slate-600 px-1">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <MapPin className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    {BRAND_CONFIG.location}
                  </span>
                  <span className="font-semibold text-[#0B1730]">
                    Serving {BRAND_CONFIG.serviceArea}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                About Us
              </span>
              <h2 id="about-heading" className="text-3xl font-extrabold text-[#0B1730] sm:text-4xl">
                Technology That Helps Businesses Move Forward.
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Founded by {BRAND_CONFIG.ownerName}, {BRAND_CONFIG.brandName} operates as an
                independent digital services practice focused on helping businesses build a
                dependable online presence without unnecessary complexity.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                Every project starts with listening carefully to your goals, explaining technical
                choices in plain language, and delivering clean, responsive work that supports real
                customer conversations.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B1730] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#142B52]"
                >
                  Learn More About Us
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS (renders only if genuine testimonials exist) */}
      <TestimonialsSection />

      {/* 10. FAQ SECTION */}
      <section className="bg-white py-18 sm:py-24" aria-labelledby="home-faq-heading">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
              Common Questions
            </span>
            <h2
              id="home-faq-heading"
              className="mt-2 text-3xl font-extrabold text-[#0B1730] sm:text-4xl"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Clear answers about our services, process, pricing approach, and how we work with
              clients across India.
            </p>
          </Reveal>

          <div className="mt-10">
            <FaqAccordion items={FAQS} headingId="home-faq-heading" />
          </div>
        </div>
      </section>

      {/* 11. CONTACT & LEAD GENERATION */}
      <section className="bg-[#F5F7FB] py-18 sm:py-24" aria-labelledby="home-contact-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                Start a Conversation
              </span>
              <h2
                id="home-contact-heading"
                className="text-3xl font-extrabold text-[#0B1730] sm:text-4xl"
              >
                Have a Project in Mind? Let&apos;s Build It.
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Tell us about your business and what you want to achieve. Let&apos;s discuss a
                suitable digital solution.
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href={BRAND_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-[#2563EB]/40"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#0B1730]">WhatsApp Consultation</div>
                    <div className="text-xs text-slate-500">
                      Quickest way to discuss your project
                    </div>
                  </div>
                </a>

                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-[#2563EB]/40"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#B45309]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#0B1730]">{BRAND_CONFIG.phoneDisplay}</div>
                    <div className="text-xs text-slate-500">Direct phone enquiry</div>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0B1730]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#0B1730]">{BRAND_CONFIG.location}</div>
                    <div className="text-xs text-slate-500">
                      Serving clients across {BRAND_CONFIG.serviceArea}
                    </div>
                  </div>
                </div>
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
