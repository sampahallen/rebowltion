import { Heart, Leaf, MapPin, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

import { AnimatedSection } from '../components/ui/AnimatedSection'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { Heading, Label } from '../components/ui/Typography'
import { HERO_IMAGE, MOCK_BOWLS } from '../data'

function StoryHero() {
  return (
    <section
      className="relative flex min-h-[72vh] items-center justify-center bg-cover bg-center text-center"
      style={{ backgroundImage: `url(${HERO_IMAGE})` }}
    >
      <div className="absolute inset-0 bg-primary/45" />
      <Container className="relative z-10">
        <Heading level={1} className="text-surface-bright">
          THE REBOWLTION
        </Heading>
        <p className="mt-sm text-body-lg text-surface-bright">
          How we&apos;re changing breakfast in Accra
        </p>
      </Container>
    </section>
  )
}

function StorySection() {
  return (
    <AnimatedSection className="bg-surface-bright py-xxl">
      <Container>
        <div className="grid items-center gap-xl md:grid-cols-2">
          <div>
            <Label className="text-secondary">The Daily Grind</Label>
            <Heading level={2} className="mt-sm">
              STILL EATING THE SAME THING EVERY MORNING?
            </Heading>
            <p className="mt-md text-body-md text-primary/70">
              For too long, the morning rush in Accra has meant compromising on
              health. Greasy snacks or repetitive heavy meals that leave you
              feeling sluggish before the day has even truly begun.
            </p>
          </div>
          <img
            src={MOCK_BOWLS[3].image}
            alt="Minimal breakfast plate"
            className="aspect-square w-full rounded-md border border-outline-variant object-cover"
          />
        </div>

        <div className="mt-xxl grid items-center gap-xl md:grid-cols-2">
          <img
            src={MOCK_BOWLS[0].image}
            alt="Tropical Rebowltion breakfast bowl"
            className="aspect-[4/5] w-full rounded-md object-cover"
          />
          <div>
            <Label className="text-secondary">A New Dawn</Label>
            <Heading level={2} className="mt-sm">
              BREAK YOUR ROUTINE
            </Heading>
            <p className="mt-md text-body-md text-primary/70">
              We believe breakfast should be a celebration of flavor and
              vitality. By blending coastal tropical fruits with nutrient-dense
              superfoods, we created a ritual that fuels your body and sparks
              your creativity.
            </p>
            <div className="mt-md flex flex-wrap gap-xs">
              {['Fresh Papaya', 'Ghanaian Cocoa', 'Local Honey'].map((tag) => (
                <span
                  key={tag}
                  className="rounded bg-accent-teal/20 px-sm py-xs text-label-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </AnimatedSection>
  )
}

const pillars = [
  {
    title: 'Real Ingredients',
    detail: 'No additives, no hidden sugars. Just the raw, vibrant power of nature.',
    icon: Leaf,
  },
  {
    title: 'Nutrition First',
    detail: 'Expertly balanced macros to keep your energy steady through the day.',
    icon: Heart,
  },
  {
    title: 'Local Pride',
    detail: 'We celebrate Ghanaian agriculture one artisan bowl at a time.',
    icon: MapPin,
  },
]

function MissionGrid() {
  return (
    <AnimatedSection className="bg-surface py-xxl">
      <Container>
        <Heading level={2} className="text-center">
          OUR PILLARS
        </Heading>
        <div className="mt-xl grid gap-md md:grid-cols-3">
          {pillars.map(({ title, detail, icon: Icon }) => (
            <article
              key={title}
              className="rounded-md border border-outline-variant bg-surface-container-lowest p-lg text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-teal text-secondary">
                <Icon size={24} />
              </div>
              <h3 className="mt-md font-serif text-[24px] text-primary">
                {title}
              </h3>
              <p className="mt-sm text-body-md text-primary/70">{detail}</p>
            </article>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  )
}

const team = [
  {
    name: 'Afia A.',
    role: 'Creative Director',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80',
  },
  {
    name: 'Ama B.',
    role: 'Head of Nutrition',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80',
  },
  {
    name: 'Ekow D.',
    role: 'Sourcing Lead',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
  },
  {
    name: 'Selina K.',
    role: 'Operations',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80',
  },
]

function TeamSection() {
  return (
    <AnimatedSection className="bg-surface-bright py-xxl">
      <Container>
        <div className="grid gap-lg md:grid-cols-[0.9fr_1fr] md:items-end">
          <div>
            <Label className="text-secondary">The Team</Label>
            <Heading level={2} className="mt-sm">
              MEET THE REVOLUTIONARIES
            </Heading>
          </div>
          <p className="text-body-md text-primary/70">
            A collective of chefs, nutritionists, and Accra locals united by a
            single vision: better fuel for our city.
          </p>
        </div>
        <div className="mt-xl grid gap-md sm:grid-cols-2 lg:grid-cols-4">
          {team.map((person) => (
            <article key={person.name}>
              <img
                src={person.image}
                alt={person.name}
                className="aspect-[4/5] w-full rounded-md object-cover grayscale"
              />
              <h3 className="mt-md text-body-md font-semibold">{person.name}</h3>
              <p className="text-label-sm uppercase tracking-wider text-primary/65">
                {person.role}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  )
}

const stats = [
  ['500+', 'Bowls served daily'],
  ['20+', 'Local farmers supported'],
  ['0', 'Plastic waste policy'],
  ['100%', 'Natural ingredients'],
]

function ImpactStats() {
  return (
    <AnimatedSection className="bg-primary-container py-xxl text-surface-bright">
      <Container className="text-center">
        <Label className="text-surface-bright/75">Our Impact</Label>
        <Heading level={2} className="mt-xs text-surface-bright">
          WE GROW WITH ACCRA
        </Heading>
        <div className="mt-xl grid gap-lg sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([number, label]) => (
            <div key={label}>
              <p className="font-serif text-[44px] leading-none">{number}</p>
              <p className="mt-sm text-label-lg uppercase tracking-wider text-surface-bright/75">
                {label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  )
}

function AboutCta() {
  return (
    <AnimatedSection className="bg-surface-bright py-xxl">
      <Container>
        <div className="rounded-xl bg-secondary-container p-xl text-center">
          <ShieldCheck className="mx-auto mb-md text-secondary" size={32} />
          <Heading level={2}>JOIN THE REBOWLTION</Heading>
          <p className="mx-auto mt-sm max-w-[620px] text-body-md text-primary/70">
            Ready to transform your mornings? Step into our world and experience
            breakfast as it was meant to be: fresh, local, and full of life.
          </p>
          <div className="mt-lg flex flex-col justify-center gap-md sm:flex-row">
            <Link to="/locations">
              <Button variant="primary" as="span">
                Order Now
              </Button>
            </Link>
            <Link to="/locations">
              <Button variant="secondary" as="span">
                Find a Location
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </AnimatedSection>
  )
}

export function About() {
  return (
    <>
      <StoryHero />
      <StorySection />
      <MissionGrid />
      <TeamSection />
      <ImpactStats />
      <AboutCta />
    </>
  )
}
