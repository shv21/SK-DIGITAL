import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Code2, Database, GitBranch, Globe, Server, Terminal } from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import ProjectMockup from '../components/ProjectMockup';
import PackagesSection from '../components/PackagesSection';
import FaqAccordion from '../components/FaqAccordion';
import { BRAND_CONFIG } from '../config/brand';
import { PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';
import { INSIGHTS } from '../data/insights';
import { FAQS } from '../data/faqs';

// The four most recent insight articles (nonprofit fundraising & strategy).
const FEATURED_INSIGHTS = INSIGHTS.slice(4);

const WHY_POINTS = [
  {
    title: 'Thoughtful Solutions',
    text: 'Every build starts with understanding your business model and actual requirements.',
  },
  {
    title: 'Modern Development',
    text: 'Clean, maintainable code engineered for speed and cross-device responsiveness.',
  },
  {
    title: 'Clear Communication',
    text: 'Direct collaboration with zero agency layers and transparent scope.',
  },
  {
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

      {/* SECTION A — 50/50 BLACK & EDGE-TO-EDGE PHOTOGRAPH HERO */}
      <section className="relative bg-[#090C14] text-white lg:min-h-[86vh] lg:grid lg:grid-cols-2">
        {/* Left 50% — Black Canvas + Bold White Typography */}
        <div className="flex items-center px-6 py-20 sm:px-10 lg:px-16 xl:px-24">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl space-y-6"
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F59E0B]">
              Digital Solutions
            </p>

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-[3.5rem]">
              Digital Experiences That Move Your Business Forward.
            </h1>

            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              We build professional websites, applications and digital marketing solutions that help
              businesses establish their presence and reach more customers.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 bg-white px-7 py-3.5 text-sm font-bold text-[#090C14] transition-colors hover:bg-[#2563EB] hover:text-white"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <a
                href="#packages"
                className="inline-flex items-center gap-2 border border-white/25 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                View Pricing
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right 50% — Edge-to-Edge Real Photograph */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="relative min-h-[360px] lg:min-h-full overflow-hidden"
        >
          <img
            src="/images/hero-workspace.jpg"
            alt="Modern software and creative workspace"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </section>

      {/* SECTION B — SERVICES: WHAT WE DO */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="services-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <h2
                id="services-heading"
                className="text-4xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl"
              >
                What We Do
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Design, engineering, and digital marketing structured around real business growth.
              </p>
              <div className="overflow-hidden">
                <img
                  src="/images/services-editorial.jpg"
                  alt="Digital design and development workspace"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group flex items-center justify-between gap-6 py-6 transition-colors hover:bg-[#F5F7FB] px-3 -mx-3"
                >
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {service.category}
                    </span>
                    <h3 className="text-xl font-bold text-[#0B1730] group-hover:text-[#2563EB] transition-colors sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600">{service.shortDescription}</p>
                  </div>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#2563EB]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C — WHY SK DIGITAL */}
      <section className="bg-[#F5F7FB] py-20 sm:py-28" aria-labelledby="why-sk-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <img
                src="/images/collaboration-studio.jpg"
                alt="Collaborating on digital product strategy"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 space-y-8">
              <h2
                id="why-sk-heading"
                className="text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl"
              >
                Technology Meets Business Growth.
              </h2>

              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {WHY_POINTS.map((point) => (
                  <div key={point.title} className="py-5">
                    <h3 className="text-lg font-bold text-[#0B1730]">{point.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{point.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION D — TECHNOLOGIES */}
      <section
        id="technologies"
        className="bg-white py-20 sm:py-24 scroll-mt-16"
        aria-labelledby="technologies-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <h2
              id="technologies-heading"
              className="text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-4xl"
            >
              Built With Modern Technology.
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-slate-200 pt-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {TECHNOLOGIES.map((tech) => {
              const Icon = tech.icon;
              return (
                <div key={tech.name} className="flex items-center gap-3">
                  <Icon className="h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[#172033]">{tech.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION D2 — PRICING & PACKAGES (INR) */}
      <PackagesSection />

      {/* SECTION E — OUR WORK: SELECTED PROJECTS */}
      <section className="bg-[#0B1730] py-20 text-white sm:py-28" aria-labelledby="work-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-8 sm:flex-row sm:items-end">
            <h2 id="work-heading" className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              Selected Projects.
            </h2>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F59E0B] hover:text-white transition-colors"
            >
              View All Work <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Editorial Varied Layout */}
          <div className="mt-12 space-y-16">
            {selectedProjects[0] && (
              <Reveal>
                <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-7">
                    <Link to={`/portfolio/${selectedProjects[0].slug}`} className="block">
                      <ProjectMockup project={selectedProjects[0]} size="lg" />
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
                      className="inline-flex items-center gap-2 pt-2 text-sm font-bold text-white hover:text-[#F59E0B]"
                    >
                      View Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            )}

            <div className="grid gap-12 md:grid-cols-2">
              {selectedProjects.slice(1).map((project, idx) => (
                <Reveal key={project.slug} delay={idx * 0.08}>
                  <article className="space-y-4">
                    <Link to={`/portfolio/${project.slug}`} className="block">
                      <ProjectMockup project={project} size="md" />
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
                      className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#F59E0B]"
                    >
                      View Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION F — OUR PROCESS: FROM IDEA TO LAUNCH */}
      <section className="bg-[#F5F7FB] py-20 sm:py-28" aria-labelledby="process-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <h2
              id="process-heading"
              className="text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl"
            >
              From Idea to Launch.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-8 border-t border-slate-300 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 0.06}>
                <div className="space-y-3">
                  <span className="block text-4xl font-extrabold text-[#2563EB]">{item.num}.</span>
                  <h3 className="text-xl font-bold text-[#0B1730]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION F2 — INSIGHTS & JOURNAL */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="insights-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                Insights &amp; Journal
              </span>
              <h2
                id="insights-heading"
                className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl"
              >
                Ideas for a Digital World.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Practical guides on web architecture, search visibility, fundraising, and digital
                growth for modern businesses and nonprofits.
              </p>
            </div>
            <Link
              to="/insights"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#0B1730] transition-colors"
            >
              View All Insights <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {FEATURED_INSIGHTS.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.06}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6 transition-all hover:-translate-y-0.5 hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#2563EB]">{article.category}</span>
                      <span className="text-slate-400">{article.readTime}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-extrabold leading-snug tracking-tight text-[#0B1730]">
                      <Link
                        to={`/insights/${article.slug}`}
                        className="hover:text-[#2563EB] transition-colors"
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
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1730] hover:text-[#2563EB]"
                    >
                      Read Article
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION F3 — FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-[#F5F7FB] py-20 sm:py-28" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              Clarity &amp; Transparency
            </span>
            <h2
              id="faq-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Everything you need to know before starting your website, application, or marketing
              project.
            </p>
          </Reveal>

          <div className="mt-10">
            <FaqAccordion items={FAQS} headingId="faq-heading" />
          </div>
        </div>
      </section>

      {/* SECTION G — CONTACT CTA */}
      <section className="bg-[#090C14] py-24 text-white" aria-labelledby="contact-cta-heading">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-4">
              <h2
                id="contact-cta-heading"
                className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
              >
                Have Something in Mind? Let&apos;s Build It.
              </h2>
              <p className="text-base text-slate-300 sm:text-lg">
                Tell us about your project and let&apos;s discuss how we can help.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#2563EB] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={BRAND_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/25 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
