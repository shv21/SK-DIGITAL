import Reveal from '../Reveal';

const STEPS = [
  {
    step: 'STEP 01',
    title: 'Define the Scope',
    description:
      "Understand the client's business, goals, requirements and expected deliverables.",
  },
  {
    step: 'STEP 02',
    title: 'Plan the Project',
    description: 'Prepare the project structure, timeline, technology choices and scope.',
  },
  {
    step: 'STEP 03',
    title: 'Design and Develop',
    description: 'Create the interface and implement the required functionality.',
  },
  {
    step: 'STEP 04',
    title: 'Test and Deliver',
    description: 'Test the project, resolve issues, deploy and provide the agreed handover.',
  },
];

export default function DeliveryProcess() {
  return (
    <section className="bg-[#0B1730] py-20 text-white sm:py-24" aria-labelledby="process-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
            Project Delivery Process
          </span>
          <h2 id="process-heading" className="mt-2 text-3xl font-extrabold sm:text-4xl">
            How We Bring Your Ideas to Life.
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Our commitment to consistent quality in every project, from initial scope to final
            handover.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.06}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#142B52]/70 p-6">
                <div>
                  <span className="inline-block rounded bg-[#2563EB] px-2.5 py-1 text-xs font-bold tracking-wider text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
