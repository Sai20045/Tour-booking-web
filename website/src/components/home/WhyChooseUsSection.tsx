import { Compass } from 'lucide-react'
import { useSiteContent } from '../../hooks/useCatalog'
import { valueIcons } from '../../utils/valueIcons'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'

// Homepage: dark "why travel with us" band — the company values and headline
// numbers. Both are edited in the admin (Site content → About page), so the
// homepage and About page always say the same thing.

export default function WhyChooseUsSection() {
  const { about, general } = useSiteContent()
  const values = about.values.slice(0, 4)
  if (values.length === 0 && about.stats.length === 0) return null

  return (
    <section className="relative isolate overflow-hidden bg-slate-950 py-20 sm:py-28">
      {/* Soft orange glows */}
      <div aria-hidden="true" className="absolute -top-40 -left-32 -z-10 size-[480px] rounded-full bg-brand-600/25 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-32 -bottom-40 -z-10 size-[420px] rounded-full bg-amber-500/15 blur-3xl" />

      <Container>
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow={`Why ${general.siteName}`}
            title="Travel India with people who know it"
            subtitle="Small groups, local experts and honest prices — the way we'd want to travel ourselves."
          />
        </Reveal>

        {values.length > 0 && (
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal
                as="li"
                key={value.title}
                delay={index * 100}
                className="group rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-brand-500/40 hover:bg-white/[0.07]"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-linear-to-br from-brand-500 to-brand-700 text-white shadow-glow [&_svg]:size-6">
                  {valueIcons[value.icon] ?? <Compass />}
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{value.description}</p>
              </Reveal>
            ))}
          </ul>
        )}

        {about.stats.length > 0 && (
          <Reveal>
            <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-4">
              {about.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse bg-slate-950 px-6 py-8 text-center">
                  <dt className="mt-1 text-sm font-medium text-slate-400">{stat.label}</dt>
                  <dd className="text-gradient text-4xl font-extrabold sm:text-5xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </Container>
    </section>
  )
}
