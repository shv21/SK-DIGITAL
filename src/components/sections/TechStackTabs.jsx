import { useState } from 'react';
import { Code2, Database, GitBranch, Layers, Server, Smartphone } from 'lucide-react';
import Reveal from '../Reveal';

const TECH_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: Code2,
    items: [
      { name: 'HTML5', note: 'Semantic structure' },
      { name: 'CSS3', note: 'Modern responsive layouts' },
      { name: 'JavaScript', note: 'Interactive client logic' },
      { name: 'React', note: 'Component-driven UI' },
      { name: 'Tailwind CSS', note: 'Utility-first styling' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: Server,
    items: [
      { name: 'Node.js', note: 'Server runtime' },
      { name: 'Express.js', note: 'API & middleware' },
      { name: 'REST APIs', note: 'Structured integrations' },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    icon: Database,
    items: [
      { name: 'MongoDB', note: 'Document data modeling' },
      { name: 'Firebase', note: 'Cloud database & auth' },
    ],
  },
  {
    id: 'frameworks',
    label: 'Frameworks',
    icon: Layers,
    items: [
      { name: 'React', note: 'Single-page & modular apps' },
      { name: 'Express.js', note: 'Web & API server' },
      { name: 'Tailwind CSS', note: 'Design system tokens' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    icon: Smartphone,
    items: [
      { name: 'Responsive Web Apps', note: 'Mobile-first interfaces' },
      { name: 'Progressive Web Apps', note: 'Installable web experiences' },
      { name: 'React UI Architecture', note: 'Touch-friendly workflows' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Deployment',
    icon: GitBranch,
    items: [
      { name: 'Git', note: 'Version tracking' },
      { name: 'GitHub', note: 'Repository & collaboration' },
      { name: 'Vite', note: 'Fast bundling & builds' },
    ],
  },
];

export default function TechStackTabs() {
  const [activeTab, setActiveTab] = useState(TECH_CATEGORIES[0].id);
  const current = TECH_CATEGORIES.find((c) => c.id === activeTab) || TECH_CATEGORIES[0];

  return (
    <section
      id="technologies"
      className="bg-white py-20 sm:py-24 scroll-mt-20"
      aria-labelledby="technologies-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            Technical Capabilities
          </span>
          <h2
            id="technologies-heading"
            className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-4xl"
          >
            Technologies Behind Our Solutions.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Proven, maintainable technologies selected around your project scope and performance
            needs.
          </p>
        </Reveal>

        {/* Interactive Category Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Technology categories"
        >
          {TECH_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = cat.id === activeTab;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                  isSelected
                    ? 'bg-[#0B1730] text-white shadow-sm'
                    : 'bg-[#F5F7FB] text-[#172033] hover:bg-slate-200/70'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${isSelected ? 'text-[#F59E0B]' : 'text-[#2563EB]'}`}
                  aria-hidden="true"
                />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Technology Grid */}
        <div
          role="tabpanel"
          aria-label={current.label}
          className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
        >
          {current.items.map((tech) => {
            const Icon = current.icon;
            return (
              <div
                key={tech.name}
                className="flex flex-col items-center rounded-xl border border-slate-200 bg-[#F5F7FB] p-6 text-center transition-colors hover:border-[#2563EB]/40 hover:bg-white"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white text-[#2563EB] shadow-sm ring-1 ring-slate-200/70">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#0B1730]">{tech.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{tech.note}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
