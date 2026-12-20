import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  GitBranch,
  Globe,
  Lightbulb,
  Mail,
  MapPin,
  MessagesSquare,
  Phone,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import ProjectMockup from '../components/ProjectMockup';
import PackagesSection from '../components/PackagesSection';
import FaqAccordion from '../components/FaqAccordion';
import SocialLinks from '../components/SocialLinks';
import OurStorySection from '../components/OurStorySection';
import { BRAND_CONFIG } from '../config/brand';
import { PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';
import { INSIGHTS } from '../data/insights';
import { FAQS } from '../data/faqs';

// The four most recent insight articles (nonprofit fundraising & strategy).
const FEATURED_INSIGHTS = INSIGHTS.slice(4);

const HERO_STATS = [
  { value: '20+', label: 'Services' },
  { value: '7', label: 'Package categories' },
  { value: '100%', label: 'Transparent pricing' },
];

const WHY_POINTS = [
  {
    icon: Lightbulb,
    title: 'Thoughtful Solutions',
    text: 'Every build starts with understanding your business model and actual requirements.',
  },
  {
    icon: Code2,
    title: 'Modern Development',
    text: 'Clean, maintainable code engineered for speed and cross-device responsiveness.',
  },
  {
    icon: MessagesSquare,
    title: 'Clear Communication',
    text: 'Direct collaboration with zero agency layers and transparent scope.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable Delivery',
    text: 'Structured milestones, thorough testing, and dependable post-launch support.',
  },
];

const TECHNOLOGIES = [
  { name: 'HTML5', icon: Globe },
  { name: 'CSS3', icon: Code2 },
  { name: 'JavaScript', icon: Terminal },
  { name: 'React', icon: Code2 },
  { name: 'Tailwind CSS', icon: Code2 },
  { name: 'Node.js', icon: Server },
  { name: 'Express.js', icon: Server },
  { name: 'MongoDB', icon: Database },
  { name: 'Firebase', icon: Database },
  { name: 'REST APIs', icon: Globe },
  { name: 'Git & GitHub', icon: GitBranch },
  { name: 'Vite', icon: Terminal },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover',
    text: 'Understand your business, objectives, and project requirements.',
  },
  {
    num: '02',
    title: 'Plan',
    text: 'Define the project scope, timeline, architecture, and deliverables.',
  },
  {
    num: '03',
    title: 'Build',
    text: 'Design the interface and develop the website, app, or campaign.',
  },
  {
    num: '04',
    title: 'Deliver',
    text: 'Test across devices, deploy cleanly, and hand over with support.',
  },
];

function SectionLabel({ children, tone = 'blue' }) {
  const isAmber = tone === 'amber';
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${
        isAmber ? 'text-[#F59E0B]' : 'text-[#2563EB]'
      }`}
    >
      <span
        className={`h-px w-6 ${isAmber ? 'bg-[#F59E0B]' : 'bg-[#2563EB]'}`}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const selectedProjects = PROJECTS.slice(0, 3);
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <SEO
        title=""
        description="SK Digital Technologies builds professional websites, applications, and digital marketing solutions for businesses across India — transparent INR pricing, nonprofit fundraising services, and practical insights."
        path="/"
        schema={faqSchema}
      />

      {/* SECTION A — SPLIT HERO */}
      <section className="relative overflow-hidden bg-[#090C14] text-white lg:grid lg:min-h-[88vh] lg:grid-cols-2">
        <div
          className="bg-grid-pattern-dark pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_right,black,transparent_70%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-40 top-1/4 h-[28rem] w-[28rem] rounded-full bg-[#2563EB]/20 blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#F59E0B]/10 blur-[110px]"
          aria-hidden="true"
        />

        <div className="relative flex items-center px-6 py-24 sm:px-10 lg:px-16 lg:py-20 xl:px-24">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <SectionLabel tone="amber">Digital Solutions</SectionLabel>

            <h1 className="mt-6 text-balance text-4xl font-extrabold leading-[1.07] tracking-tight text-white sm:text-5xl xl:text-[3.5rem]">
              Digital Experiences That Move Your Business Forward
              <span className="text-[#F59E0B]">.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
              We build professional websites, applications and digital marketing solutions that help
              businesses establish their presence and reach more customers.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#090C14] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2563EB] hover:text-white"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <a
                href="#packages"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10"
              >
                View Pricing
                <ArrowRight
                  className="h-4 w-4 opacity-60 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>

            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-7">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 text-2xl font-extrabold text-white">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-full"
        >
          <img
            src="/images/hero-sk-digital.jpg"
            alt="SK Digital Technologies team collaborating at their office workstations"
            className="animate-hero-zoom h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#090C14]/80 via-[#090C14]/10 to-transparent lg:bg-gradient-to-r lg:from-[#090C14] lg:via-[#090C14]/10 lg:to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-6 right-6 hidden items-center gap-2 rounded-full border border-white/15 bg-black/30 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
            Banda, Uttar Pradesh · Serving all of India
          </div>
        </motion.div>
      </section>

      {/* SECTION B — SERVICES */}
      <section className="bg-white py-24 sm:py-32" aria-labelledby="services-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="space-y-6 lg:sticky lg:top-24">
                <SectionLabel>What We Do</SectionLabel>
                <h2
                  id="services-heading"
                  className="text-balance text-4xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl"
                >
                  Services built for clarity &amp; growth.
                </h2>
                <p className="text-base leading-relaxed text-slate-600">
                  Design, engineering, and digital marketing structured around real business growth
                  — from your first website to always-on campaigns.
                </p>
                <div className="group overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                  <img
                    src="/images/services-editorial.jpg"
                    alt="Digital design and development workspace"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#0B1730]"
                >
                  Explore all {SERVICES.length} services
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                  All Services
                </span>
                <span className="rounded-full bg-[#F5F7FB] px-3 py-1 text-xs font-bold text-[#0B1730]">
                  {SERVICES.length}
                </span>
              </div>

              <div className="divide-y divide-slate-200">
                {SERVICES.map((service, index) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="group relative -mx-2 flex items-start justify-between gap-6 px-4 py-6 transition-colors duration-300 hover:bg-[#F5F7FB]"
                  >
                    <span
                      className="absolute bottom-5 left-0 top-5 w-[2px] rounded-full bg-[#2563EB] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    <div className="flex gap-4">
                      <span className="w-7 shrink-0 pt-1 text-xs font-bold tabular-nums text-slate-300 transition-colors duration-300 group-hover:text-[#2563EB]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          {service.category}
                        </span>
                        <h3 className="mt-1 text-xl font-bold text-[#0B1730] transition-colors duration-300 group-hover:text-[#2563EB] sm:text-2xl">
                          {service.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                          {service.shortDescription}
                        </p>
                      </div>
                    </div>
                    <span className="mt-2 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all duration-300 group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C — WHY SK DIGITAL */}
      <section
        className="relative overflow-hidden bg-[#F5F7FB] py-24 sm:py-32"
        aria-labelledby="why-sk-heading"
      >
        <div
          className="pointer-events-none absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-[#2563EB]/10 blur-[130px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <div className="group relative">
                <div
                  className="absolute -left-4 -top-4 hidden h-full w-full rounded-2xl border-2 border-[#F59E0B]/25 sm:block"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-2xl border border-white shadow-xl shadow-slate-200/70">
                  <img
                    src="/images/collaboration-studio.jpg"
                    alt="Collaborating on digital product strategy"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <SectionLabel>Why SK Digital</SectionLabel>
              <h2
                id="why-sk-heading"
                className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl"
              >
                Technology meets business growth.
              </h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {WHY_POINTS.map((point) => {
                  const Icon = point.icon;
                  return (
                    <div
                      key={point.title}
                      className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/30 hover:shadow-lg"
                    >
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] transition-colors duration-300 group-hover:bg-[#2563EB] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-base font-bold text-[#0B1730]">{point.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{point.text}</p>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION C2 — OUR STORY */}
      <OurStorySection />

      {/* SECTION D — TECHNOLOGIES */}
      <section
        id="technologies"
        className="scroll-mt-20 bg-white py-20 sm:py-24"
        aria-labelledby="technologies-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <SectionLabel>Our Stack</SectionLabel>
            <h2
              id="technologies-heading"
              className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-4xl"
            >
              Built with modern technology.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              A practical, well-supported stack chosen for speed, maintainability, and long-term
              reliability.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {TECHNOLOGIES.map((tech) => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.name}
                  className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2563EB]/30 hover:shadow-md"
                >
                  <Icon
                    className="h-5 w-5 shrink-0 text-[#2563EB] transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold text-[#172033]">{tech.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION D2 — PRICING & PACKAGES (INR) */}
      <PackagesSection />

      {/* SECTION E — OUR WORK */}
      <section className="relative overflow-hidden bg-[#0B1730] py-24 text-white sm:py-32" aria-labelledby="work-heading">
        <div
          className="bg-grid-pattern-dark pointer-events-none absolute inset-0 opacity-40"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <SectionLabel tone="amber">Selected Work</SectionLabel>
              <h2
                id="work-heading"
                className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl"
              >
                Selected Projects.
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#F59E0B] transition-colors hover:text-white"
            >
              View All Work
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-12 space-y-16">
            {selectedProjects[0] && (
              <Reveal>
                <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-7">
                    <Link
                      to={`/portfolio/${selectedProjects[0].slug}`}
                      className="group block overflow-hidden rounded-2xl"
                    >
                      <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
                        <ProjectMockup project={selectedProjects[0]} size="lg" />
                      </div>
                    </Link>
                  </div>
                  <div className="lg:col-span-5 space-y-4">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
                      {selectedProjects[0].category} • {selectedProjects[0].badge}
                    </span>
                    <h3 className="text-2xl font-extrabold sm:text-3xl">
                      {selectedProjects[0].title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                      {selectedProjects[0].shortDescription}
                    </p>
                    <Link
                      to={`/portfolio/${selectedProjects[0].slug}`}
                      className="group inline-flex items-center gap-2 pt-2 text-sm font-bold text-white transition-colors hover:text-[#F59E0B]"
                    >
                      View Project
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            )}

            <div className="grid gap-12 md:grid-cols-2">
              {selectedProjects.slice(1).map((project, idx) => (
                <Reveal key={project.slug} delay={idx * 0.08}>
                  <article className="space-y-4">
                    <Link
                      to={`/portfolio/${project.slug}`}
                      className="group block overflow-hidden rounded-2xl"
                    >
                      <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
                        <ProjectMockup project={project} size="md" />
                      </div>
                    </Link>
                    <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
                      {project.category} • {project.badge}
                    </span>
                    <h3 className="text-xl font-extrabold sm:text-2xl">{project.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-300">
                      {project.shortDescription}
                    </p>
                    <Link
                      to={`/portfolio/${project.slug}`}
                      className="group inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-[#F59E0B]"
                    >
                      View Project
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION F — OUR PROCESS */}
      <section className="bg-[#F5F7FB] py-24 sm:py-32" aria-labelledby="process-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <SectionLabel>How We Work</SectionLabel>
            <h2
              id="process-heading"
              className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl"
            >
              From idea to launch.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              A clear, collaborative process with defined milestones and no surprises.
            </p>
          </Reveal>

          <div className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div
              className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent lg:block"
              aria-hidden="true"
            />
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 0.06}>
                <div className="group relative">
                  <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-sm font-extrabold text-[#2563EB] shadow-sm transition-colors duration-300 group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white">
                    {item.num}
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-[#0B1730]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION F2 — INSIGHTS */}
      <section className="bg-white py-24 sm:py-32" aria-labelledby="insights-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <SectionLabel>Insights &amp; Journal</SectionLabel>
              <h2
                id="insights-heading"
                className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl"
              >
                Ideas for a digital world.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Practical guides on web architecture, search visibility, fundraising, and digital
                growth for modern businesses and nonprofits.
              </p>
            </div>
            <Link
              to="/insights"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#0B1730]"
            >
              View All Insights
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {FEATURED_INSIGHTS.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.06}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/30 hover:bg-white hover:shadow-lg">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#2563EB]">{article.category}</span>
                      <span className="text-slate-400">{article.readTime}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-extrabold leading-snug tracking-tight text-[#0B1730]">
                      <Link
                        to={`/insights/${article.slug}`}
                        className="transition-colors hover:text-[#2563EB]"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-slate-200 pt-4">
                    <Link
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1730] transition-colors hover:text-[#2563EB]"
                    >
                      Read Article
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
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

      {/* SECTION F3 — FAQ */}
      <section className="bg-[#F5F7FB] py-24 sm:py-32" aria-labelledby="faq-heading">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <SectionLabel>Clarity &amp; Transparency</SectionLabel>
              <h2
                id="faq-heading"
                className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-4xl"
              >
                Frequently asked questions
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Everything you need to know before starting your website, application, or marketing
                project.
              </p>
              <Link
                to="/faq"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#0B1730]"
              >
                View all FAQs
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <FaqAccordion items={FAQS} headingId="faq-heading" />
          </div>
        </div>
      </section>

      {/* SECTION G — CONTACT CTA */}
      <section className="relative overflow-hidden bg-[#090C14] py-24 text-white" aria-labelledby="contact-cta-heading">
        <div
          className="bg-grid-pattern-dark pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#2563EB]/25 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#F59E0B]/10 blur-[100px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm sm:p-12 lg:p-16">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <div className="max-w-2xl space-y-4">
                  <SectionLabel tone="amber">Start a Project</SectionLabel>
                  <h2
                    id="contact-cta-heading"
                    className="text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
                  >
                    Have something in mind? Let&apos;s build it.
                  </h2>
                  <p className="text-base text-slate-300 sm:text-lg">
                    Tell us about your project and let&apos;s discuss how we can help.
                  </p>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm font-medium text-slate-300">
                    <a
                      href={BRAND_CONFIG.phoneHref}
                      className="inline-flex items-center gap-2 transition-colors hover:text-white"
                    >
                      <Phone className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                      {BRAND_CONFIG.phoneDisplay}
                    </a>
                    <a
                      href={BRAND_CONFIG.emailHref}
                      className="inline-flex items-center gap-2 transition-colors hover:text-white"
                    >
                      <Mail className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                      {BRAND_CONFIG.email}
                    </a>
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                      {BRAND_CONFIG.location}
                    </span>
                  </div>
                  <SocialLinks className="pt-2" tone="dark" />
                </div>

                <div className="flex flex-wrap gap-4">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_10px_30px_rgba(37,99,235,0.4)]"
                  >
                    Start a Project
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href={BRAND_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
