import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe, Smartphone, TrendingUp } from 'lucide-react';
import Reveal from '../Reveal';

const SPECIALIST_ITEMS = [
  {
    id: 'web',
    badge: 'Website Development',
    title: 'Websites Built for Speed, Trust & Conversion',
    description:
      'From corporate websites to custom web applications and online storefronts, every build is engineered for mobile usability and clear customer journeys.',
    features: [
      'Business websites',
      'Landing pages',
      'E-commerce websites',
      'Web applications',
      'Website redesign',
    ],
    href: '/services/website-development',
    cta: 'Explore Website Development',
    icon: Globe,
    reverse: false,
  },
  {
    id: 'app',
    badge: 'Application Development',
    title: 'Practical Applications Tailored to Your Workflow',
    description:
      'Purpose-built mobile and web applications that simplify operations, serve customers cleanly, and connect reliably with your backend data.',
    features: [
      'Mobile applications',
      'Custom business applications',
      'Responsive application experiences',
    ],
    href: '/services/app-development',
    cta: 'Explore App Development',
    icon: Smartphone,
    reverse: true,
  },
  {
    id: 'marketing',
    badge: 'Digital Marketing',
    title: 'Targeted Visibility Across Search & Social Channels',
    description:
      'Coordinated SEO, paid advertising, and social media execution focused on reaching relevant customers and turning interest into WhatsApp or form enquiries.',
    features: [
      'SEO & GEO Optimization',
      'Google Ads',
      'Meta Ads',
      'Social media management',
      'Online brand visibility',
    ],
    href: '/services/digital-marketing',
    cta: 'Explore Digital Marketing',
    icon: TrendingUp,
    reverse: false,
  },
];

export default function SpecialistSolutions() {
  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="specialist-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            Specialist Solutions
          </span>
          <h2
            id="specialist-heading"
            className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-4xl"
          >
            Focused Expertise Across Core Digital Pillars
          </h2>
        </Reveal>

        <div className="mt-14 space-y-16">
          {SPECIALIST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id}>
                <div className="grid items-center gap-10 rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6 sm:p-10 lg:grid-cols-12">
                  {/* Visual Panel */}
                  <div
                    className={`lg:col-span-5 ${item.reverse ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div className="rounded-xl bg-[#0B1730] p-7 text-white shadow-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#2563EB]">
                          <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                        </div>
                        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#F59E0B]">
                          {item.badge}
                        </span>
                      </div>
                      <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                        {item.features.map((feat) => (
                          <div
                            key={feat}
                            className="flex items-center justify-between rounded-lg bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200"
                          >
                            <span>{feat}</span>
                            <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Text Content */}
                  <div
                    className={`lg:col-span-7 space-y-5 ${
                      item.reverse ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      {item.badge}
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#0B1730] sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="text-base leading-relaxed text-slate-600">{item.description}</p>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {item.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2 text-sm font-medium text-[#172033]"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2">
                      <Link
                        to={item.href}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#0B1730] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
                      >
                        {item.cta}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
