import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  Cpu,
  Gauge,
  Headphones,
  Layers,
  MessageSquare,
  MonitorSmartphone,
  ShieldCheck,
} from 'lucide-react';
import Reveal from '../Reveal';

const FEATURES = [
  {
    num: '01',
    title: 'Custom Solutions',
    description: 'Build solutions around actual business requirements.',
    icon: Code2,
  },
  {
    num: '02',
    title: 'Modern Technology',
    description: 'Use appropriate modern technologies for websites and applications.',
    icon: Cpu,
  },
  {
    num: '03',
    title: 'Responsive Development',
    description: 'Create experiences that work across mobile, tablet and desktop.',
    icon: MonitorSmartphone,
  },
  {
    num: '04',
    title: 'Client-Focused Approach',
    description: 'Understand requirements and maintain clear communication.',
    icon: MessageSquare,
  },
  {
    num: '05',
    title: 'Performance Conscious',
    description: 'Focus on speed, usability and reliable implementation.',
    icon: Gauge,
  },
  {
    num: '06',
    title: 'Transparent Process',
    description: 'Define scope, expectations and deliverables clearly.',
    icon: ShieldCheck,
  },
  {
    num: '07',
    title: 'Scalable Architecture',
    description: 'Use maintainable structures appropriate to project requirements.',
    icon: Layers,
  },
  {
    num: '08',
    title: 'Ongoing Support',
    description: 'Provide agreed maintenance, updates and technical support.',
    icon: Headphones,
  },
];

export default function WhyChooseSection() {
  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="why-choose-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Intro Column */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
              Expert Execution
            </span>
            <h2
              id="why-choose-heading"
              className="text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-4xl"
            >
              Why Choose SK Digital?
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              We combine thoughtful design, modern technology and a client-focused approach to
              deliver digital solutions aligned with your business goals.
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
              >
                Get a Free Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {/* Right 8-Feature Enterprise Grid */}
          <div className="lg:col-span-8 grid gap-5 sm:grid-cols-2">
            {FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <Reveal key={feat.num} delay={Math.min(idx * 0.04, 0.24)}>
                  <div className="group h-full rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-[#2563EB]/40 hover:shadow-md">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F5F7FB] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-bold tracking-wider text-slate-400">
                        {feat.num}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#0B1730]">{feat.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {feat.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
