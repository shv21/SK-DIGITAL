import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import ProjectMockup from '../components/ProjectMockup';
import ServiceHeroBackdrop from '../components/ServiceHeroBackdrop';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <>
      <SEO
        title="Our Work & Portfolio"
        description="Explore web development, application, SEO, and digital marketing demonstration concepts and case studies by SK Digital Technologies."
        path="/portfolio"
      />

      <section className="page-hero bg-[#0B1730] py-16 text-white sm:py-20">
        <ServiceHeroBackdrop slug="page:portfolio" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
              Portfolio &amp; Case Studies
            </span>
            <h1 className="text-3xl font-extrabold sm:text-5xl">Our Work</h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              Each concept below demonstrates our UI architecture, technical approach, and
              problem-solving process. Demonstration projects are clearly labeled for full
              transparency.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FB] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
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
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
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
                      <h2 className="mt-3 text-xl font-bold text-[#0B1730]">{project.title}</h2>
                      <p className="mt-2 text-sm text-slate-600">{project.shortDescription}</p>

                      <ul className="mt-4 space-y-1.5">
                        {project.keyFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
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
    </>
  );
}
