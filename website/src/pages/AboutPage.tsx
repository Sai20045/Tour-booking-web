import type { ReactNode } from 'react'
import { CircleCheck, Compass, IndianRupee, Leaf, ShieldCheck } from 'lucide-react'
import { unsplash } from '../data/destinations'
import { companyStats, companyValues, milestones, teamMembers, type ValueIcon } from '../data/about'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import CtaBanner from '../components/ui/CtaBanner'

// /about — company story, stats, values, journey timeline and team.

// Map the icon name stored in data to an actual icon component.
const valueIcons: Record<ValueIcon, ReactNode> = {
  compass: <Compass />,
  rupee: <IndianRupee />,
  shield: <ShieldCheck />,
  leaf: <Leaf />,
}

const storyPoints = [
  'Handpicked stays, tested by our own team',
  'Small groups with expert local guides',
  'Clear ₹ pricing with GST shown upfront',
]

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function AboutPage() {
  return (
    <>
      <title>About Us | Wanderly</title>

      <PageHeader
        breadcrumb="About"
        eyebrow="Our story"
        title="Made in India, for travellers who love India"
        subtitle="We're a team of trekkers, historians and food lovers building the easiest way to explore our own country."
        imageUrl={unsplash('1571536802807-30451e3955d8', 1600)}
        imageAlt="Wooden boats on the Ganges at dusk with the ghats of Varanasi behind"
      />

      {/* ---------- Story ---------- */}
      <section className="py-20 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Two overlapping photos */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <img
              src={unsplash('1602643163983-ed0babc39797')}
              alt="Pink sandstone facade of Hawa Mahal in Jaipur"
              loading="lazy"
              className="aspect-[4/5] w-4/5 rounded-3xl object-cover shadow-lifted"
            />
            <img
              src={unsplash('1593693397690-362cb9666fc2')}
              alt="Traditional houseboat on the Kerala backwaters"
              loading="lazy"
              className="absolute right-0 -bottom-8 aspect-square w-1/2 rounded-3xl border-8 border-white object-cover shadow-lifted"
            />
            <div className="absolute top-6 -left-2 rounded-2xl bg-white px-5 py-4 shadow-lifted sm:-left-6">
              <p className="font-display text-3xl font-semibold text-forest-700">10 yrs</p>
              <p className="text-sm text-muted">of crafting journeys</p>
            </div>
          </div>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Who we are"
              title="We believe the best trips start close to home"
            />
            <div className="mt-6 space-y-4 leading-relaxed text-muted">
              <p>
                Wanderly began in 2016 with a simple frustration: planning a trip within India meant
                juggling dozens of agents, unclear prices and hotels that looked nothing like their
                photos.
              </p>
              <p>
                So we started doing it ourselves — visiting every stay, walking every route and working
                directly with local guides and homestay owners. Today we run hundreds of tours across 28
                states, but every itinerary is still designed by someone who has been there.
              </p>
            </div>
            <ul className="mt-8 space-y-3">
              {storyPoints.map((point) => (
                <li key={point} className="flex items-center gap-3 font-medium text-ink">
                  <CircleCheck className="size-5 shrink-0 text-forest-600" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ---------- Stats band ---------- */}
      <section className="bg-forest-900 py-14">
        <Container>
          <dl className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
            {companyStats.map((stat) => (
              // <dt> must come before <dd> in HTML; flex-col-reverse shows the number on top.
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-2 text-sm text-sand-300">{stat.label}</dt>
                <dd className="font-display text-4xl font-semibold text-white sm:text-5xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ---------- Values ---------- */}
      <section className="bg-sand-50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="What we stand for"
            title="Travel that feels easy — and does good"
            subtitle="Four promises behind every Wanderly trip."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companyValues.map((value) => (
              <article
                key={value.title}
                className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-sand-200/70 transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-forest-50 text-forest-600 [&_svg]:size-6">
                  {valueIcons[value.icon]}
                </span>
                <h3 className="mt-5 font-sans text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{value.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- Timeline ---------- */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Our journey" title="Ten years on the road" />
          <ol className="relative mx-auto mt-14 max-w-3xl border-l-2 border-forest-100 pl-8 sm:pl-10">
            {milestones.map((milestone) => (
              <li key={milestone.year} className="relative pb-10 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute top-1 -left-[41px] size-4 rounded-full border-4 border-white bg-forest-600 ring-2 ring-forest-100 sm:-left-[49px]"
                />
                <p className="text-sm font-semibold tracking-wider text-forest-600">{milestone.year}</p>
                <h3 className="mt-1 text-xl font-semibold">{milestone.title}</h3>
                <p className="mt-1 text-muted">{milestone.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- Team ---------- */}
      <section className="bg-sand-50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="The people"
            title="Meet the team behind your trips"
            subtitle="A small team with a big love for India's mountains, coasts and cities."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <article
                key={member.name}
                className="rounded-2xl bg-white p-6 text-center shadow-soft ring-1 ring-sand-200/70"
              >
                <span
                  aria-hidden="true"
                  className="mx-auto flex size-20 items-center justify-center rounded-full bg-linear-to-br from-forest-500 to-forest-700 font-display text-2xl font-semibold text-white"
                >
                  {getInitials(member.name)}
                </span>
                <h3 className="mt-5 font-sans text-lg font-semibold">{member.name}</h3>
                <p className="text-sm font-medium text-forest-600">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{member.bio}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Ready to explore India with us?"
        subtitle="Browse our handpicked tours or talk to a travel expert who will plan every detail for you."
      />
    </>
  )
}
