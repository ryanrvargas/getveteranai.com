import {
  ArrowRight,
  BrainCircuit,
  CalendarCheck,
  Code2,
  Database,
  GitMerge,
  FileCode2,
  ListChecks,
  Download,
  Handshake,
  Layers3,
  Mail,
  MessageSquareText,
  PhoneCall,
  Radar,
  Server,
  Workflow,
} from 'lucide-react'
import { createFileRoute } from '@tanstack/react-router'

import { SiteFooter, SiteHeader } from '@/components/site-shell'
import { businessEmails } from '@/lib/business-emails'

const title = 'Veteran AI Solutions | AI Engineering, Automation & HPC'
const description = 'Veteran-owned technical services specializing in HPC and scientific computing workflows, custom AI software, business automation and conversational AI.'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://getveteranai.com/' },
      { name: 'twitter:card', content: 'summary' },
    ],
    links: [{ rel: 'canonical', href: 'https://getveteranai.com/' }],
  }),
  component: Home,
})

const practices = [
  {
    title: 'HPC & Scientific Computing',
    description: 'Scientific software, Slurm workflow automation, research-facing tools, and integrations with existing computing resources.',
    href: '#hpc',
    icon: Server,
  },
  {
    title: 'AI & Business Automation',
    description: 'Custom AI applications, machine learning, software engineering, and integrated workflows that reduce repetitive work.',
    href: '#automation',
    icon: BrainCircuit,
  },
  {
    title: 'Conversational AI',
    description: 'AI receptionists, intelligent call routing, lead intake, follow-up, scheduling, and human handoff.',
    href: '#how',
    icon: PhoneCall,
  },
]

const hpcCapabilities = [
  { title: 'Slurm job automation', description: 'Generate job scripts, streamline submission, monitor job status, and retrieve computational results.', icon: FileCode2 },
  { title: 'Scientific workflow integration', description: 'Connect research software and existing approved cluster environments with reusable workflow tools.', icon: GitMerge },
  { title: 'Research-facing applications', description: 'Build Python tooling, desktop interfaces, and scientific data-processing utilities around researchers’ needs.', icon: Code2 },
  { title: 'AI-assisted workflow guidance', description: 'Develop interfaces that retrieve relevant documentation and help users navigate computational workflows.', icon: Layers3 },
  { title: 'Testing & reproducibility', description: 'Evaluate integrations, automate tests, and improve workflow reliability and reproducibility.', icon: ListChecks },
]

const hpcWorkflow = [
  { title: 'Prepare', description: 'Generate job scripts and validate inputs.', icon: FileCode2 },
  { title: 'Submit', description: 'Integrate with existing Slurm environments.', icon: Server },
  { title: 'Monitor', description: 'Make job status and progress easier to track.', icon: Radar },
  { title: 'Retrieve', description: 'Collect computational results for analysis.', icon: Download },
]

const capabilities = [
  {
    title: 'AI & machine learning',
    description: 'Develop, evaluate, and integrate models for the problem at hand, with measurable performance and reproducible testing.',
    icon: BrainCircuit,
  },
  {
    title: 'LLM applications & RAG',
    description: 'Build language-model applications that retrieve relevant information from your documents and systems to support useful, grounded responses.',
    icon: Layers3,
  },
  {
    title: 'Workflow orchestration',
    description: 'Orchestrate repetitive work across forms, scheduling, email, SMS, databases, and existing business tools.',
    icon: Workflow,
  },
  {
    title: 'Custom software & integration',
    description: 'Design and build practical applications, APIs, and integrations around existing systems and operational requirements.',
    icon: Code2,
  },
  {
    title: 'Data, analytics & computer vision',
    description: 'Develop data pipelines, predictive analytics, and image-classification solutions with evaluation that reflects the intended use.',
    icon: Database,
  },
]

const experience = [
  {
    title: 'Inkly',
    area: 'Founder / collaborative project',
    description: 'Our founder contributed to Inkly, an AI-assisted research computing platform used by researchers at the University of North Carolina Wilmington. His contributions include automating job preparation, Slurm submission, monitoring, and retrieval of computational results, alongside research-facing software and workflow integrations.',
    technologies: ['Slurm', 'HPC workflows', 'Retrieval-based assistance', 'Desktop software'],
    icon: Server,
  },
  {
    title: 'Applied machine learning',
    area: 'Founder projects',
    description: 'Developed predictive gameplay models and deep-learning image-classification projects, supported by model evaluation and reproducible Python workflows.',
    technologies: ['Predictive modeling', 'Computer vision', 'Python'],
    icon: BrainCircuit,
  },
  {
    title: 'Conversational automation',
    area: 'Veteran AI Solutions LLC',
    description: 'Developed and tested AI voice reception, telephony integration, structured intake, and automated business notifications.',
    technologies: ['Voice AI', 'Telephony', 'Workflow integration'],
    icon: PhoneCall,
  },
]

const steps = [
  { title: 'Answer & recover', description: 'Handle inbound calls and recover missed-call opportunities when your team is busy or unavailable.', icon: PhoneCall },
  { title: 'Capture', description: 'Collect the caller’s details and reason for contacting you.', icon: Radar },
  { title: 'Follow up', description: 'Notify your team and send the appropriate next step when configured.', icon: MessageSquareText },
  { title: 'Route & hand off', description: 'Route callers to scheduling or a human with the context they need.', icon: CalendarCheck },
]

const businesses = [
  { name: 'Deck Life LLC', href: 'https://decklifeservice.com/', description: 'Marine service business working with Veteran AI Solutions.' },
  { name: 'Prizm Marketing', href: 'https://prizmmarketing.org/', description: 'Marketing business working with Veteran AI Solutions.' },
]

const container = 'mx-auto w-[min(calc(100%-2.5rem),70rem)]'
const sectionHeading = 'font-display text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.045em]'
const primaryButton = 'group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#62d4ff] to-[#8ef0c7] px-5 py-3.5 font-bold text-[#03101b] transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8ef0c7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07111f]'
const secondaryButton = 'inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.035] px-5 py-3.5 font-semibold text-white transition hover:border-[#62d4ff]/50 hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#62d4ff]'

function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#07111f] text-[#f5f7fb]">
      <SiteHeader home />
      <main>
        <section className="relative isolate border-b border-white/10">
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
            <div className="absolute -right-40 -top-56 size-[42rem] rounded-full bg-[#62d4ff]/12 blur-[110px]" />
            <div className="absolute -left-52 top-48 size-[34rem] rounded-full bg-[#8ef0c7]/7 blur-[110px]" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
          </div>
          <div className={container + ' grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-14 lg:py-28'}>
            <div className="animate-rise min-w-0">
              <p className="text-sm font-semibold tracking-wide text-[#8ef0c7]">Veteran-owned · Wilmington, North Carolina</p>
              <h1 className="mt-5 font-display text-[clamp(2.85rem,6.3vw,5.2rem)] font-semibold leading-[1.02] tracking-[-0.055em]">
                AI engineering, <span className="bg-gradient-to-r from-[#b9eaff] to-[#8ef0c7] bg-clip-text text-transparent">automation & scientific computing.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#aebbd0]">
                Veteran AI Solutions LLC develops practical software, artificial intelligence, and automation solutions for businesses, research teams, and technology partners. From high-performance computing workflows to intelligent business systems and conversational AI, we help reduce manual work and improve how people interact with complex systems.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="/contact/" className={primaryButton}>Discuss Your Project <ArrowRight className="size-4" aria-hidden="true" /></a>
                <a href="#services" className={secondaryButton}>Explore our services</a>
              </div>
            </div>

            <div className="animate-rise rounded-[1.5rem] border border-[#62d4ff]/20 bg-[#0c1a2d]/85 p-5 shadow-2xl shadow-black/25 sm:p-7 [animation-delay:140ms]">
              <h2 className="font-display text-xl font-semibold">Our engineering approach</h2>
              <p className="mt-2 text-sm leading-6 text-[#aebbd0]">From requirements to a tested solution.</p>
              <div className="mt-6 grid gap-3">
                {[
                  { icon: GitMerge, title: 'Understand & design', body: 'Map the workflow, constraints, and integration points.' },
                  { icon: Code2, title: 'Build & integrate', body: 'Develop the right software, models, or automation.' },
                  { icon: Radar, title: 'Evaluate & refine', body: 'Test performance and fit against real requirements.' },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.title} className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/[0.035] p-4">
                      <Icon className="mt-0.5 size-5 shrink-0 text-[#8ef0c7]" aria-hidden="true" />
                      <div>
                        <h3 className="font-semibold text-white">{item.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-[#aebbd0]">{item.body}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-48 border-b border-white/10 py-16 sm:scroll-mt-36 sm:py-24 xl:scroll-mt-24">
          <div className={container}>
            <h2 className={sectionHeading}>What we build</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-[#aebbd0]">Technical solutions built around your existing systems, requirements, and operational goals.</p>
            <div className="mt-9 grid gap-4 lg:grid-cols-3">
              {practices.map((practice) => {
                const Icon = practice.icon
                return (
                  <a key={practice.title} href={practice.href} className="group flex flex-col rounded-[1.3rem] border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#62d4ff]/50 hover:bg-white/[0.055] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#62d4ff] sm:p-7">
                    <div className="grid size-12 place-items-center rounded-xl border border-[#62d4ff]/20 bg-[#62d4ff]/8">
                      <Icon className="size-6 text-[#8ef0c7]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">{practice.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-[#aebbd0]">{practice.description}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#8ef0c7]">Explore service <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                  </a>
                )
              })}
            </div>
          </div>
        </section>

        <section id="hpc" className="scroll-mt-48 border-b border-white/10 bg-[#0a1626] py-16 sm:scroll-mt-36 sm:py-24 xl:scroll-mt-24">
          <div className={container}>
            <div className="grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <p className="text-sm font-semibold text-[#8ef0c7]">HPC & Scientific Computing</p>
                <h2 className={sectionHeading + ' mt-3'}>High-performance computing & scientific workflow automation.</h2>
              </div>
              <div>
                <p className="text-lg leading-8 text-[#aebbd0]">We develop software that simplifies research computing workflows, connects researchers to existing HPC resources, and automates repetitive tasks throughout the computational job lifecycle.</p>
                <p className="mt-4 text-sm leading-7 text-[#aebbd0]">For university research groups, scientific computing teams, national laboratories, federal scientific agencies, and their technology contractors.</p>
                <a href="/contact/" className="mt-5 inline-flex items-center gap-2 font-bold text-[#8ef0c7] hover:text-white">Discuss Your Project <ArrowRight className="size-4" aria-hidden="true" /></a>
              </div>
            </div>
            <div className="mt-9 grid gap-3 rounded-[1.3rem] border border-[#62d4ff]/20 bg-[#0c1a2d] p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-4">
              {hpcWorkflow.map((step) => {
                const Icon = step.icon
                return (
                  <div key={step.title} className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
                    <Icon className="size-6 text-[#62d4ff]" aria-hidden="true" />
                    <h3 className="mt-3 font-display text-lg font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#aebbd0]">{step.description}</p>
                  </div>
                )
              })}
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {hpcCapabilities.map((capability) => {
                const Icon = capability.icon
                return (
                  <article key={capability.title} className="rounded-[1.3rem] border border-white/10 bg-white/[0.03] p-6">
                    <Icon className="size-6 text-[#8ef0c7]" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-lg font-semibold">{capability.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#aebbd0]">{capability.description}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="automation" className="scroll-mt-48 border-b border-white/10 py-16 sm:scroll-mt-36 sm:py-24 xl:scroll-mt-24">
          <div className={container}>
            <p className="text-sm font-semibold text-[#8ef0c7]">AI & Business Automation</p>
            <h2 className={sectionHeading + ' mt-3'}>AI-powered software & integrated workflows.</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-[#aebbd0]">We build custom software, intelligent applications, and automation that work with your existing systems, from model development and data processing to business workflow orchestration.</p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((capability) => {
                const Icon = capability.icon
                return (
                  <article key={capability.title} className="rounded-[1.3rem] border border-white/10 bg-white/[0.03] p-6 sm:p-7">
                    <div className="grid size-11 place-items-center rounded-xl border border-[#62d4ff]/20 bg-[#62d4ff]/8">
                      <Icon className="size-5 text-[#8ef0c7]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">{capability.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#aebbd0]">{capability.description}</p>
                  </article>
                )
              })}
            </div>
            <a href="/contact/" className="mt-6 inline-flex items-center gap-2 font-bold text-[#8ef0c7] hover:text-white">Discuss Your Project <ArrowRight className="size-4" aria-hidden="true" /></a>
          </div>
        </section>

        <section id="how" className="scroll-mt-48 sm:scroll-mt-36 xl:scroll-mt-24 border-b border-white/10 bg-[#0a1626] py-16 sm:py-24">
          <div className={container}>
            <div className="grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <p className="text-sm font-semibold text-[#8ef0c7]">Conversational AI</p>
                <h2 className={sectionHeading + ' mt-3'}>AI receptionists that connect calls to action.</h2>
              </div>
              <div>
                <p className="text-lg leading-8 text-[#aebbd0]">Give callers a conversation instead of voicemail. Capture the details your team needs, organize leads and automate the next step while keeping a human in the loop.</p>
                <a href="/contact/" className="mt-5 inline-flex items-center gap-2 font-bold text-[#8ef0c7] hover:text-white">Discuss Your Project <ArrowRight className="size-4" aria-hidden="true" /></a>
              </div>
            </div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => {
                const Icon = step.icon
                return (
                  <article key={step.title} className="rounded-xl border border-white/10 bg-white/[0.035] p-5">
                    <Icon className="size-6 text-[#62d4ff]" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-lg font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#aebbd0]">{step.description}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="experience" className="scroll-mt-48 sm:scroll-mt-36 xl:scroll-mt-24 border-b border-white/10 py-16 sm:py-24">
          <div className={container}>
            <h2 className={sectionHeading}>Selected technical experience</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-[#aebbd0]">Founder contributions and projects, alongside work developed by Veteran AI Solutions.</p>
            <div className="mt-9 grid gap-4 lg:grid-cols-3">
              {experience.map((project) => {
                const Icon = project.icon
                return (
                  <article key={project.title} className="flex flex-col rounded-[1.3rem] border border-white/10 bg-[#0c1a2d] p-6 sm:p-7">
                    <div className="flex items-center gap-3 text-sm font-semibold text-[#8ef0c7]"><Icon className="size-5 shrink-0" aria-hidden="true" />{project.area}</div>
                    <h3 className="mt-5 font-display text-2xl font-semibold">{project.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-[#aebbd0]">{project.description}</p>
                    <ul aria-label="Technical areas" className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => <li className="rounded-md border border-white/10 bg-white/[0.035] px-2.5 py-1.5 text-xs text-[#d4deed]" key={technology}>{technology}</li>)}
                    </ul>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-48 sm:scroll-mt-36 xl:scroll-mt-24 border-b border-white/10 py-16 sm:py-24">
          <div className={container + ' grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16'}>
            <div>
              <h2 className={sectionHeading}>About Veteran AI Solutions</h2>
              <p className="mt-5 text-lg leading-8 text-[#aebbd0]">Founded by Ryan Vargas, a Marine Corps veteran with a Computer Science background and a concentration in Artificial Intelligence at UNCW. We are a veteran-owned software business based in Wilmington, North Carolina.</p>
              <p className="mt-4 leading-7 text-[#aebbd0]">Our approach combines hands-on experience in AI, research computing, and operational automation with reproducible testing, practical deployment considerations, and solutions designed around the customer’s needs.</p>
              <div className="mt-6">
                <p className="text-sm font-semibold text-[#ccd5e4]">Founder inquiries</p>
                <a href={`mailto:${businessEmails.founder}`} className="mt-2 inline-flex max-w-full items-start gap-2 text-sm font-semibold text-[#a9e8f5] underline-offset-4 hover:underline"><Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" /><span className="min-w-0 break-all">{businessEmails.founder}</span></a>
              </div>
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold">Businesses we work with</h3>
              <div className="mt-4 grid gap-3">
                {businesses.map((business) => (
                  <a key={business.name} href={business.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-5 rounded-xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-[#62d4ff]/35" aria-label={'Visit ' + business.name}>
                    <div>
                      <p className="font-display text-xl font-semibold">{business.name}</p>
                      <p className="mt-2 text-sm leading-6 text-[#aebbd0]">{business.description}</p>
                    </div>
                    <ArrowRight className="size-5 shrink-0 text-[#8ef0c7] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="partner" className="scroll-mt-48 sm:scroll-mt-36 xl:scroll-mt-24 py-16 sm:py-24">
          <div className={container}>
            <div className="grid gap-8 rounded-[1.5rem] border border-[#62d4ff]/20 bg-[linear-gradient(120deg,rgba(98,212,255,0.09),rgba(142,240,199,0.035))] p-6 sm:p-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
              <div>
                <Handshake className="size-8 text-[#8ef0c7]" aria-hidden="true" />
                <h2 className={sectionHeading + ' mt-4'}>Teaming & pilot opportunities</h2>
                <p className="mt-4 leading-7 text-[#ccd5e4]">We welcome collaboration with businesses, technology firms, research organizations, and government contractors on HPC and scientific software, AI development, systems integration, automation, and scoped pilots.</p>
                <p className="mt-3 text-sm leading-6 text-[#aebbd0]">Government deployments are subject to customer approval and contract-specific security, privacy, and operational requirements.</p>
              </div>
              <div className="flex min-w-0 flex-col gap-3 lg:items-start lg:justify-self-end">
                <a href="/contact/" className={primaryButton}>Discuss Your Project <ArrowRight className="size-4" aria-hidden="true" /></a>
                <div>
                  <p className="text-sm font-semibold text-[#ccd5e4]">Contracts & teaming inquiries</p>
                  <a href={`mailto:${businessEmails.contracts}`} className="mt-2 inline-flex max-w-full items-start gap-2 text-sm font-semibold text-[#a9e8f5] underline-offset-4 hover:underline"><Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" /><span className="min-w-0 break-all">{businessEmails.contracts}</span></a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
