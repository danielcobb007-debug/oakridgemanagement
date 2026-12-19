// Projects and Platforms sections.
// Copy here is limited to material approved for public use. Anything whose
// relationship to ORM, stage, or claims could not be confirmed is left out.

type Step = { name: string; detail: string };

type Project = {
  slug: string;
  name: string;
  stage: string;
  thesis: string;
  body: string[];
  framework: Step[];
  principle?: string;
};

type Platform = {
  slug: string;
  name: string;
  stage: string;
  thesis: string;
  problem: string;
  howItWorks: Step[];
  whyOrm: string;
  whatItIsNot: string;
  next: string;
};

const projects: Project[] = [
  {
    slug: "capacity-ledger",
    name: "Capacity Ledger",
    stage: "In development",
    thesis: "Underwriting what gets promised against what gets delivered.",
    body: [
      "Compute and power operators publicly commit to capacity long before it exists. Capacity Ledger records those commitments from public operator disclosure and follows what is later reported as delivered.",
      "Kept over time, that record becomes a set of base rates: how often commitments are realized, and under what conditions. Those base rates can inform underwriting, siting and capital decisions.",
    ],
    framework: [
      { name: "Record", detail: "Public commitments by operators, captured from their own disclosures." },
      { name: "Evidence", detail: "What is later reported as delivered, kept as a running history." },
      { name: "Base rates", detail: "How often commitments are realized, used as a conditional input, not a forecast." },
    ],
    principle: "Experience first. Trend second. Forecast third.",
  },
  {
    slug: "holdco-operating-system",
    name: "HoldCo Operating System",
    stage: "In development",
    thesis: "An AI operating layer for a multi-entity holding company.",
    body: [
      "A set of coordinated AI agents for procurement, deals, finance and projects, working from one shared knowledge base across ORM and its affiliated platforms.",
      "The first agent in development handles procurement.",
    ],
    framework: [
      { name: "Knowledge base", detail: "One shared record across entities." },
      { name: "Agents", detail: "Procurement first, then deals, finance and projects." },
      { name: "Reuse", detail: "Built to serve more than one entity." },
    ],
  },
];

const platforms: Platform[] = [
  {
    slug: "benefits-booth",
    name: "Benefits Booth",
    stage: "Building",
    thesis: "A second set of eyes on employee benefits decisions.",
    problem:
      "Benefits decisions come with complex contracts, competing proposals and financial tradeoffs that are easy to miss. Brokers and employers rarely have time to test the assumptions before they commit to another year of coverage.",
    howItWorks: [
      { name: "Review", detail: "Examine the proposals, contracts and supporting documents." },
      { name: "Compare", detail: "Find the differences in cost, coverage and financial exposure." },
      { name: "Challenge", detail: "Flag overlooked risks, unsupported assumptions and open questions." },
      { name: "Explain", detail: "Put the findings in plain language for the people deciding." },
    ],
    whyOrm:
      "ORM pairs industry experience with software development to turn a repeatable advisory process into a product.",
    whatItIsNot:
      "Benefits Booth does not sell insurance, and it does not replace the broker\u2019s professional judgment.",
    next: "Testing the renewal review process on simulated cases before a broker pilot.",
  },
];

function SectionHeader({
  eyebrow,
  title,
  intro,
  id,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  id: string;
}) {
  return (
    <div className="mb-12 md:mb-16">
      <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4">{eyebrow}</p>
      <h2 id={id} className="text-4xl md:text-5xl font-black text-zinc-50 tracking-tight max-w-2xl">
        {title}
      </h2>
      <p className="text-zinc-400 text-sm md:text-base mt-4 max-w-2xl leading-relaxed">{intro}</p>
    </div>
  );
}

function StageBadge({ stage }: { stage: string }) {
  return (
    <span className="inline-flex text-xs font-medium px-2.5 py-1 rounded-full bg-amber-400/10 text-amber-400">
      {stage}
    </span>
  );
}

export function PlatformsSection() {
  return (
    <section
      id="platforms"
      aria-labelledby="platforms-heading"
      className="scroll-mt-20 py-24 px-6 border-t border-zinc-800/50"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          id="platforms-heading"
          eyebrow="Platforms"
          title="Built to serve a market"
          intro="Products and businesses ORM is building for outside customers. Each is shown at its current stage."
        />

        <div className="grid gap-6">
          {platforms.map((p) => (
            <article
              key={p.slug}
              aria-labelledby={`${p.slug}-name`}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 md:p-10"
            >
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <StageBadge stage={p.stage} />
                <span className="text-zinc-600 text-xs">Developed by ORM</span>
              </div>
              <h3 id={`${p.slug}-name`} className="font-bold text-zinc-100 text-2xl md:text-3xl mb-2">
                {p.name}
              </h3>
              <p className="text-zinc-300 text-base md:text-lg mb-8">{p.thesis}</p>

              <div className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-8 lg:gap-12">
                <div>
                  <p className="text-zinc-500 text-xs font-medium tracking-widest uppercase mb-3">The problem</p>
                  <p className="text-zinc-400 text-sm leading-relaxed">{p.problem}</p>
                </div>
                <div>
                  <p className="text-zinc-500 text-xs font-medium tracking-widest uppercase mb-3">How it works</p>
                  <ol className="grid sm:grid-cols-2 gap-px bg-zinc-800/60 rounded-lg overflow-hidden border border-zinc-800">
                    {p.howItWorks.map((s, i) => (
                      <li key={s.name} className="bg-zinc-950/60 p-4">
                        <span className="text-amber-400 text-xs font-semibold">{String(i + 1).padStart(2, "0")}</span>
                        <span className="block text-zinc-100 text-sm font-semibold mt-1">{s.name}</span>
                        <span className="block text-zinc-500 text-xs leading-relaxed mt-1">{s.detail}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <dl className="grid md:grid-cols-3 gap-6 mt-8 pt-6 border-t border-zinc-800">
                <div>
                  <dt className="text-zinc-500 text-xs font-medium tracking-widest uppercase mb-2">Why ORM</dt>
                  <dd className="text-zinc-400 text-sm leading-relaxed">{p.whyOrm}</dd>
                </div>
                <div>
                  <dt className="text-zinc-500 text-xs font-medium tracking-widest uppercase mb-2">What it is not</dt>
                  <dd className="text-zinc-400 text-sm leading-relaxed">{p.whatItIsNot}</dd>
                </div>
                <div>
                  <dt className="text-zinc-500 text-xs font-medium tracking-widest uppercase mb-2">What&apos;s next</dt>
                  <dd className="text-zinc-400 text-sm leading-relaxed">{p.next}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 py-24 px-6 border-t border-zinc-800/50 bg-zinc-900/30"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          id="projects-heading"
          eyebrow="Projects"
          title="Work underway at ORM"
          intro="Specific work ORM is developing now. Each starts as a thesis and a working framework. Entries are early, and not every one will proceed."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <article
              key={p.slug}
              aria-labelledby={`${p.slug}-name`}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 md:p-8 flex flex-col"
            >
              <div className="mb-6">
                <StageBadge stage={p.stage} />
              </div>
              <h3 id={`${p.slug}-name`} className="font-bold text-zinc-100 text-xl mb-2">
                {p.name}
              </h3>
              <p className="text-zinc-300 text-sm mb-4">{p.thesis}</p>
              {p.body.map((para) => (
                <p key={para} className="text-zinc-400 text-sm leading-relaxed mb-4">
                  {para}
                </p>
              ))}
              <p className="text-zinc-500 text-xs font-medium tracking-widest uppercase mt-2 mb-3">Framework</p>
              <ul className="space-y-3 mb-4">
                {p.framework.map((s) => (
                  <li key={s.name} className="text-sm leading-relaxed">
                    <span className="text-zinc-100 font-semibold">{s.name}.</span>{" "}
                    <span className="text-zinc-500">{s.detail}</span>
                  </li>
                ))}
              </ul>
              {p.principle && (
                <p className="mt-auto text-zinc-500 text-xs leading-relaxed italic border-t border-zinc-800 pt-4">
                  {p.principle}
                </p>
              )}
            </article>
          ))}
        </div>

        <p className="text-zinc-600 text-xs leading-relaxed mt-8 max-w-2xl">
          Projects are shown for discussion with qualified partners. Descriptions are not offers, forecasts or
          commitments.
        </p>
      </div>
    </section>
  );
}
