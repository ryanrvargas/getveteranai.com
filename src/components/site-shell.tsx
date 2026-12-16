import { businessEmails } from '@/lib/business-emails'

export function SiteHeader({ home = false }: { home?: boolean }) {
  const prefix = home ? '' : '/'
  const navigation = [
    { label: 'HPC & Scientific Computing', href: prefix + '#hpc' },
    { label: 'AI & Business Automation', href: prefix + '#automation' },
    { label: 'Conversational AI', href: prefix + '#how' },
    { label: 'Experience', href: prefix + '#experience' },
    { label: 'About', href: prefix + '#about' },
    { label: 'Teaming', href: prefix + '#partner' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07111f]/95 backdrop-blur-xl">
      <div className="mx-auto grid min-h-[5rem] w-[min(calc(100%-2.5rem),70rem)] grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 py-3 xl:flex xl:justify-between xl:gap-5 xl:py-0">
        <a href="/" aria-label="Veteran AI Solutions home" className="w-fit rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#62d4ff]">
          <img src="/veteran-ai-logo.svg" alt="Veteran AI Solutions" className="h-auto w-[10.5rem] sm:w-[13rem] xl:w-[12rem]" />
        </a>
        <nav aria-label="Primary navigation" className="order-last col-span-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#aebbd0] sm:gap-x-5 sm:text-sm xl:order-none xl:gap-x-4 xl:text-xs">
          {navigation.map((item) => (
            <a key={item.label} className="rounded-sm transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#62d4ff]" href={item.href}>{item.label}</a>
          ))}
        </nav>
        <a className="rounded-lg border border-[#62d4ff]/30 bg-[#62d4ff]/8 px-3 py-2 text-sm font-semibold text-[#dcecff] transition hover:border-[#62d4ff]/65 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#62d4ff] sm:px-4" href="/contact/">Contact</a>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-8 text-sm text-[#aebbd0]">
      <div className="mx-auto flex w-[min(calc(100%-2.5rem),70rem)] flex-wrap items-center justify-between gap-5">
        <div>
          <div>© 2026 Veteran AI Solutions LLC</div>
          <a className="mt-2 inline-block break-all text-[#a9e8f5] underline-offset-4 hover:underline" href={`mailto:${businessEmails.info}`}>{businessEmails.info}</a>
        </div>
        <div className="flex flex-wrap gap-5">
          <a className="underline-offset-4 transition hover:text-white hover:underline" href="/contact/">Contact</a>
          <a className="underline-offset-4 transition hover:text-white hover:underline" href="/privacy/">Privacy Policy</a>
          <a className="underline-offset-4 transition hover:text-white hover:underline" href="/terms/">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  )
}
