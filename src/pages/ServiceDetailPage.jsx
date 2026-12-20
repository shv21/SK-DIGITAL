import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, ShieldAlert } from 'lucide-react';
import SEO from '../components/SEO';
import ServiceIcon from '../components/ServiceIcon';
import ServiceHeroBackdrop from '../components/ServiceHeroBackdrop';
import ProjectMockup from '../components/ProjectMockup';
import FaqAccordion from '../components/FaqAccordion';
import NotFoundPage from './NotFoundPage';
import { getServiceBySlug } from '../data/services';
import { getServiceHeroImage } from '../data/serviceImages';
import { PROJECTS } from '../data/projects';
import { BRAND_CONFIG } from '../config/brand';

const MINI_PROCESS = [
  '01. Discovery & Goal Alignment',
  '02. Scope, Timeline & Architecture',
  '03. Design & Build Execution',
  '04. Testing, Launch & Support',
];

const CATEGORY_MAP = {
  Websites: 'Websites',
  Applications: 'Applications',
  SEO: 'Creative Projects',
  'Digital Marketing': 'Digital Marketing',
  'Social Media': 'Digital Marketing',
};

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const mappedCategory = CATEGORY_MAP[service.category] || service.category;
  const relatedProjects = PROJECTS.filter((p) => p.category === mappedCategory);
  const displayProjects = relatedProjects.length > 0 ? relatedProjects : PROJECTS.slice(0, 2);

  return (
    <>
      <SEO
        title={service.title}
        description={`${service.title} by ${BRAND_CONFIG.brandName}: ${service.shortDescription}`}
        path={`/services/${service.slug}`}
      />

      {/* Hero */}
      <section className="page-hero bg-[#0B1730] py-16 text-white sm:py-20">
        <ServiceHeroBackdrop
          slug={service.slug}
          imageSrc={getServiceHeroImage(service.slug)}
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Services
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#F59E0B]">
                <ServiceIcon name={service.iconName} className="h-4 w-4" />
                <span>{service.category}</span>
              </div>
              <h1 className="text-3xl font-extrabold sm:text-5xl">{service.title}</h1>
              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {service.heroSubtitle}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  Discuss {service.title}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={BRAND_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Problems Solved */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl font-extrabold text-[#0B1730] sm:text-3xl">
                Service Overview
              </h2>
              <p className="text-base leading-relaxed text-slate-600">{service.overview}</p>

              <h3 className="pt-4 text-xl font-bold text-[#0B1730]">Available Solutions</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {service.solutions.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#F5F7FB] p-4"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-[#0B1730]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6 sm:p-7">
                <div className="flex items-center gap-2.5 text-[#0B1730]">
                  <ShieldAlert className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
                  <h3 className="text-lg font-bold">Problems Solved</h3>
                </div>
                <ul className="mt-4 space-y-3">
                  {service.problemsSolved.map((problem) => (
                    <li key={problem} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                      <span>{problem}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Process */}
      <section className="bg-[#F5F7FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-[#0B1730]">Features &amp; Deliverables</h2>
              <ul className="mt-5 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-[#0B1730]">Working Process</h2>
              <ol className="mt-5 space-y-3">
                {MINI_PROCESS.map((step) => (
                  <li
                    key={step}
                    className="rounded-xl border border-slate-100 bg-[#F5F7FB] px-4 py-3 text-sm font-semibold text-[#0B1730]"
                  >
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Relevant Portfolio Projects */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#0B1730] sm:text-3xl">
            Relevant Concepts &amp; Work
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {displayProjects.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="p-4 pb-0">
                  <ProjectMockup project={project} compact />
                </div>
                <div className="p-6">
                  <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-[#B45309]">
                    {project.badge}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#0B1730]">{project.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{project.shortDescription}</p>
                  <Link
                    to={`/portfolio/${project.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    View Case Study <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="bg-[#F5F7FB] py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2
              id="service-faq-heading"
              className="text-2xl font-extrabold text-[#0B1730] sm:text-3xl"
            >
              {service.title} FAQs
            </h2>
            <div className="mt-6">
              <FaqAccordion items={service.faqs} headingId="service-faq-heading" />
            </div>
          </div>
        </section>
      )}

      {/* Contact CTA */}
      <section className="bg-[#0B1730] py-14 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Ready to discuss {service.title}?
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Share your requirements for a clear scope and realistic timeline.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to={`/contact?service=${encodeURIComponent(service.title)}`}
              className="rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Get a Free Consultation
            </Link>
            <a
              href={BRAND_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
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
