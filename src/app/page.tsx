import { ArrowRight, BarChart3, BrainCircuit, Leaf, Radar, ShieldCheck } from "lucide-react";
import Link from "next/link";

const stats = [
  { label: "Ore recovery uplift", value: "23%", subLabel: "AI-guided blasting patterns" },
  { label: "Operational savings", value: "$14.2M", subLabel: "per site, annually" },
  { label: "Emission reduction", value: "38%", subLabel: "per ton extracted" },
];

const features = [
  {
    title: "Predictive Ore Intelligence",
    description:
      "Fuse geological surveys, sensor telemetry, and historical yield data to forecast high-grade zones before you drill.",
    icon: BrainCircuit,
  },
  {
    title: "Autonomous Fleet Orchestration",
    description:
      "Coordinate haul trucks, drills, and drones with adaptive AI routing that reacts to live pit conditions.",
    icon: Radar,
  },
  {
    title: "Sustainability Command Center",
    description:
      "Monitor water usage, emissions, and land impact with automated mitigation workflows baked into every shift plan.",
    icon: Leaf,
  },
  {
    title: "Risk & Compliance Shield",
    description:
      "Detect anomalies, enforce safety protocols, and generate regulatory-ready reports in a single secure layer.",
    icon: ShieldCheck,
  },
];

const workflow = [
  {
    stage: "Ingest",
    detail: "Unify lidar, hyperspectral, fleet telemetry, and ERP sources in a secure lakehouse with automated QA.",
  },
  {
    stage: "Model",
    detail: "Custom large-action models simulate extraction scenarios, surfacing the highest ROI plan per block.",
  },
  {
    stage: "Execute",
    detail: "Deploy AI playbooks to crews and autonomous assets, adjusting routes and sequencing continuously.",
  },
  {
    stage: "Optimize",
    detail: "Closed-loop feedback captures production variance, retrains models nightly, and prescribes next steps.",
  },
];

const testimonials = [
  {
    name: "Evelyn Park",
    role: "COO, TerraForge Minerals",
    quote:
      "In six months we lifted recovery by double digits while cutting diesel consumption nearly 40%. Our board calls StratumIQ the brain of the mine.",
  },
  {
    name: "Sanjay Patel",
    role: "VP Innovation, Horizon Metals",
    quote:
      "The autonomous fleet coordination brought instant ROI—zero queueing, 18% faster cycle times, and best-in-class safety compliance.",
  },
];

const faqs = [
  {
    question: "How does the AI adapt to new geological data?",
    answer:
      "Dynamic model retraining ingests fresh core samples, drone surveys, and production logs nightly, recalibrating predictions without downtime.",
  },
  {
    question: "Can StratumIQ integrate with our existing fleet systems?",
    answer:
      "Yes. We ship connectors for CAT, Komatsu, Sandvik, and integrate with Hexagon, Deswik, and Pitram out of the box.",
  },
  {
    question: "What compliance standards do you support?",
    answer:
      "StratumIQ automates reporting for MSHA, ISO 14001, and jurisdiction-specific sustainability disclosures with auditable trails.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),transparent_55%)]" />
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400/20">
              <BrainCircuit className="h-6 w-6 text-cyan-400" />
            </div>
            <span className="text-lg font-semibold tracking-wide">StratumIQ</span>
          </div>
          <div className="hidden items-center gap-8 text-sm md:flex">
            <a href="#platform" className="text-slate-300 transition hover:text-white">
              Platform
            </a>
            <a href="#workflow" className="text-slate-300 transition hover:text-white">
              Workflow
            </a>
            <a href="#testimonials" className="text-slate-300 transition hover:text-white">
              Results
            </a>
            <a href="#faq" className="text-slate-300 transition hover:text-white">
              FAQ
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="#demo"
              className="hidden rounded-full border border-slate-700 px-5 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-400 hover:text-white md:inline-flex"
            >
              Platform Tour
            </Link>
            <Link
              href="#cta"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </nav>

        <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-24 pt-16 md:flex-row md:items-center">
          <div className="relative flex-1">
            <div className="absolute inset-0 -z-10 blur-3xl">
              <div className="h-full w-full bg-[radial-gradient(circle,_rgba(56,189,248,0.2),transparent_60%)]" />
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300/80">
              AI Mining Command Platform
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
              Unlock deeper performance with autonomous mine intelligence.
            </h1>
            <p className="mt-6 text-lg text-slate-300 md:text-xl">
              StratumIQ orchestrates geology, fleet, and sustainability in one neural control plane—delivering safer,
              greener, more profitable extraction across every shift.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="#cta"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-8 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Schedule Intelligence Audit
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="#platform"
                className="inline-flex items-center justify-center rounded-full border border-slate-700 px-8 py-3 text-base font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-white"
              >
                Explore the Platform
              </Link>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl border border-slate-800 bg-slate-900/60 px-6 py-6 shadow-lg shadow-cyan-500/5"
                >
                  <p className="text-sm uppercase tracking-wide text-slate-400">{stat.label}</p>
                  <p className="mt-2 text-3xl font-semibold text-white">{stat.value}</p>
                  <p className="text-sm text-slate-400">{stat.subLabel}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex-1 rounded-3xl border border-slate-800 bg-slate-900/50 p-8 shadow-2xl shadow-cyan-500/10">
            <div className="absolute -top-8 -right-8 hidden h-32 w-32 rounded-full bg-cyan-400/20 blur-3xl md:block" />
            <div className="flex items-center justify-between border-b border-slate-800 pb-6">
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-400">Live Operations</p>
                <h2 className="mt-1 text-2xl font-semibold text-white">Pit 7 | Atlas Ridge</h2>
              </div>
              <BarChart3 className="h-7 w-7 text-cyan-300" />
            </div>
            <div className="mt-6 space-y-6">
              {[
                { label: "Autonomous assets online", value: "64", trend: "+12%" },
                { label: "Average ore grade", value: "5.7 g/t", trend: "+0.8 g/t" },
                { label: "Energy per ton", value: "21 kWh", trend: "-7%" },
                { label: "Safety compliance index", value: "99.1%", trend: "+4.2%" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">{item.label}</p>
                    <p className="text-lg font-semibold text-white">{item.value}</p>
                  </div>
                  <span className="text-sm font-medium text-cyan-300">{item.trend}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">AI Insight</p>
              <p className="mt-3 text-sm text-slate-300">
                Adjust drill sequence in sector Delta-3 to capture 14% higher ore concentration before noon shift. Fleet
                autopilot updated. Compliance and ESG guards validated.
              </p>
            </div>
          </div>
        </section>
      </header>

      <main>
        <section id="platform" className="border-t border-slate-800/60 bg-slate-950/40">
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Platform Core</p>
              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                Built for the mines that run the world&apos;s supply chain.
              </h2>
              <p className="mt-6 text-lg text-slate-300">
                StratumIQ unifies AI-driven exploration, planning, execution, and ESG stewardship so leaders can scale
                production without compromising safety or the planet.
              </p>
              <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
                <p className="text-sm font-semibold text-white">Operational impact, quantified.</p>
                <p className="mt-2 text-sm text-slate-300">
                  Deploy in under 90 days with secure cloud or air-gapped options, and unlock autonomous mine control
                  loops across every asset.
                </p>
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.title} className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6">
                  <feature.icon className="h-6 w-6 text-cyan-300" />
                  <h3 className="mt-4 text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="workflow" className="border-t border-slate-800/60 bg-slate-950/60">
          <div className="mx-auto w-full max-w-6xl px-6 py-16">
            <div className="flex flex-col items-center text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Operational Loop</p>
              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                Intelligence that compounds with every cycle.
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-slate-300">
                From exploration to extraction to ESG reporting, StratumIQ creates a closed feedback loop that continuously
                sharpens decisions and prevents costly surprises.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-4">
              {workflow.map((step, index) => (
                <div
                  key={step.stage}
                  className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 shadow-lg shadow-cyan-500/5"
                >
                  <p className="text-sm font-semibold text-cyan-300">0{index + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold text-white">{step.stage}</h3>
                  <p className="mt-2 text-sm text-slate-300">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="border-t border-slate-800/60 bg-slate-950/80">
          <div className="mx-auto w-full max-w-6xl px-6 py-16">
            <div className="flex flex-col gap-12 md:flex-row md:items-center">
              <div className="flex-1">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Executive Proof</p>
                <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                  Trusted by tier-one operations across four continents.
                </h2>
                <p className="mt-6 text-lg text-slate-300">
                  We operate in open-pit metals, underground rare earths, and critical mineral sites where downtime costs
                  millions. Reliability and compliance are non-negotiable.
                </p>
                <div className="mt-8 flex items-center gap-8">
                  <div>
                    <p className="text-3xl font-semibold text-white">45+</p>
                    <p className="text-sm text-slate-400">Global deployments</p>
                  </div>
                  <div>
                    <p className="text-3xl font-semibold text-white">99.98%</p>
                    <p className="text-sm text-slate-400">Platform uptime</p>
                  </div>
                  <div>
                    <p className="text-3xl font-semibold text-white">120M</p>
                    <p className="text-sm text-slate-400">Tons orchestrated yearly</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 space-y-6">
                {testimonials.map((item) => (
                  <div key={item.name} className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
                    <p className="text-sm text-slate-300">“{item.quote}”</p>
                    <div className="mt-4">
                      <p className="text-sm font-semibold text-white">{item.name}</p>
                      <p className="text-xs uppercase tracking-wide text-slate-400">{item.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="border-t border-slate-800/60 bg-slate-950">
          <div className="mx-auto w-full max-w-6xl px-6 py-16">
            <div className="grid gap-12 md:grid-cols-[1.2fr,1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Answers</p>
                <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                  Everything leadership needs to deploy autonomous mining.
                </h2>
                <p className="mt-6 text-lg text-slate-300">
                  Security is fedramp-ready, rollouts are modular, and every innovation is backed by operators who have run
                  block models their entire career.
                </p>
              </div>
              <div className="space-y-6">
                {faqs.map((item) => (
                  <div key={item.question} className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
                    <p className="text-sm font-semibold text-white">{item.question}</p>
                    <p className="mt-2 text-sm text-slate-300">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="cta"
          className="border-t border-slate-800/60 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),_rgba(15,23,42,0.9))]"
        >
          <div className="mx-auto w-full max-w-5xl px-6 py-20 text-center">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Ready to command the most intelligent mine on earth?
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Book a 45-minute operations audit to map your path to an autonomous, zero-harm, net-positive site.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="mailto:hello@stratumiq.ai"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-8 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Connect with an AI Strategist
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="#platform"
                className="inline-flex items-center justify-center rounded-full border border-slate-700 px-8 py-3 text-base font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-white"
              >
                Download Platform Overview
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 bg-slate-950">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} StratumIQ Autonomous Mining Intelligence.</p>
          <div className="flex gap-6">
            <Link href="#">Privacy</Link>
            <Link href="#">Security</Link>
            <Link href="#">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
