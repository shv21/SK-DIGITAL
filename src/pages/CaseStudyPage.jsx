import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';
import ProjectMockup from '../components/ProjectMockup';
import ServiceHeroBackdrop from '../components/ServiceHeroBackdrop';
import NotFoundPage from './NotFoundPage';
import { getProjectBySlug } from '../data/projects';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SEO
        title={project.title}
        description={project.shortDescription}
        path={`/portfolio/${project.slug}`}
      />

      <section className="page-hero bg-[#0B1730] py-16 text-white sm:py-20">
        <ServiceHeroBackdrop slug="page:portfolio" />
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Portfolio
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#2563EB] px-3 py-1 text-xs font-semibold text-white">
              {project.category}
            </span>
            {project.isDemo && (
              <span className="rounded-full bg-[#F59E0B]/20 px-3 py-1 text-xs font-semibold text-[#F59E0B]">
                {project.badge}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">{project.title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
            {project.shortDescription}
          </p>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
            >
              Visit Live Website
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </section>

      <section className="bg-[#F5F7FB] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
          <ProjectMockup project={project} />

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-[#0B1730]">Project Background</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{project.background}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-[#0B1730]">
                {project.isDemo ? 'Demo Project Objectives' : 'Client Requirements'}
              </h2>
              <ul className="mt-3 space-y-2">
                {project.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2 text-sm text-slate-600">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-[#0B1730]">Challenges</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{project.challenges}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-[#0B1730]">Solution &amp; Design Approach</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{project.solution}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {project.designApproach}
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-[#0B1730]">Technologies Used</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-[#F5F7FB] px-3 py-1.5 text-xs font-semibold text-[#142B52] ring-1 ring-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-[#0B1730]">Final Deliverables</h2>
              <ul className="mt-3 space-y-2">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#0B1730] p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-xl font-bold">Need a similar solution for your business?</h2>
              <p className="mt-1 text-sm text-slate-300">
                Let&apos;s discuss how we can adapt this approach to your goals.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
