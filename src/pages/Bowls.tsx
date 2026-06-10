import {
  Bike,
  Droplet,
  Leaf,
  MapPin,
  Sparkles,
  Utensils,
  Zap,
} from 'lucide-react'
import { useMemo, useState } from 'react'

import { BowlCard } from '../components/cards/BowlCard'
import { PageHeader } from '../components/layout/PageHeader'
import { AnimatedSection } from '../components/ui/AnimatedSection'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { Heading } from '../components/ui/Typography'
import { MOCK_BOWLS } from '../data'

const categories = ['All Bowls', 'Signature Bowls', 'Protein Power', 'Tropical Classics']

function CategoryFilters({
  activeCategory,
  onSelect,
}: {
  activeCategory: string
  onSelect: (category: string) => void
}) {
  return (
    <div className="overflow-x-auto bg-surface py-lg">
      <Container className="flex min-w-max justify-start gap-md md:justify-center">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            className={`min-h-[44px] rounded-full border px-lg text-body-md transition-colors ${
              activeCategory === category
                ? 'border-primary-container bg-primary-container text-surface-bright'
                : 'border-outline-variant bg-surface text-primary'
            }`}
          >
            {category}
          </button>
        ))}
      </Container>
    </div>
  )
}

function BowlsGrid() {
  const [activeCategory, setActiveCategory] = useState(categories[0])

  const bowls = useMemo(() => {
    if (activeCategory === 'Protein Power') {
      return MOCK_BOWLS.filter((bowl) => bowl.tags.includes('High Protein'))
    }

    if (activeCategory === 'Tropical Classics') {
      return MOCK_BOWLS.filter((bowl) =>
        bowl.ingredients.some((item) =>
          ['Papaya', 'Pineapple', 'Mango', 'Coconut'].includes(item),
        ),
      )
    }

    if (activeCategory === 'Signature Bowls') {
      return MOCK_BOWLS.slice(0, 3)
    }

    return MOCK_BOWLS
  }, [activeCategory])

  return (
    <>
      <CategoryFilters
        activeCategory={activeCategory}
        onSelect={setActiveCategory}
      />
      <AnimatedSection className="bg-surface py-xxl">
        <Container>
          <div className="grid items-stretch gap-lg md:grid-cols-2 lg:grid-cols-3">
            {bowls.map((bowl) => (
              <BowlCard key={bowl.id} bowl={bowl} />
            ))}
          </div>
        </Container>
      </AnimatedSection>
    </>
  )
}

const buildSteps = [
  {
    number: '1',
    title: 'Pick Your Base',
    detail: 'Acai, coconut yogurt, oats, or chia pudding',
    icon: Leaf,
  },
  {
    number: '2',
    title: 'Add Toppings',
    detail: 'Papaya, mango, pineapple, coconut, nuts',
    icon: Droplet,
  },
  {
    number: '3',
    title: 'Boost It',
    detail: 'Peanut butter, protein powder, seeds',
    icon: Sparkles,
  },
  {
    number: '4',
    title: 'The Finish',
    detail: 'Honey, agave, or melted cocoa',
    icon: Utensils,
  },
]

function BuildYourOwn() {
  return (
    <AnimatedSection className="bg-surface-container py-xxl">
      <Container>
        <div className="text-center">
          <Heading level={2}>BUILD YOUR OWN</Heading>
          <p className="mt-sm text-body-md text-primary/70">
            Follow these four steps to create your custom masterpiece.
          </p>
        </div>
        <div className="mt-xl grid gap-md md:grid-cols-2 lg:grid-cols-4">
          {buildSteps.map(({ number, title, detail, icon: Icon }) => (
            <article
              key={title}
              className="rounded-md border border-outline-variant bg-surface-container-lowest p-lg text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent-teal text-primary">
                {number}
              </div>
              <p className="mt-lg text-label-lg uppercase tracking-wider">
                {title}
              </p>
              <p className="mt-sm min-h-[48px] text-label-sm text-primary/70">
                {detail}
              </p>
              <Icon className="mx-auto mt-md text-secondary" size={24} />
            </article>
          ))}
        </div>
        <div className="mt-xl text-center">
          <Button variant="primary">Start Building (GHC 40 Base)</Button>
        </div>
      </Container>
    </AnimatedSection>
  )
}

const benefits = [
  { title: 'Fresh Daily', detail: 'Prepared every morning', icon: Leaf },
  { title: 'High Protein', detail: 'Optimal fuel for the day', icon: Zap },
  { title: 'No Processed Sugars', detail: 'Naturally sweetened', icon: Sparkles },
  { title: 'Locally Sourced', detail: 'Supporting Ghanaian farms', icon: MapPin },
]

function MenuBenefits() {
  return (
    <AnimatedSection className="bg-surface-bright py-xl">
      <Container>
        <div className="grid gap-md md:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ title, detail, icon: Icon }) => (
            <div key={title} className="flex items-center gap-md">
              <div className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-outline-variant text-secondary">
                <Icon size={20} />
              </div>
              <div>
                <p className="text-body-md">{title}</p>
                <p className="text-label-sm text-primary/65">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  )
}

function CateringCta() {
  return (
    <AnimatedSection className="bg-surface-bright py-xxl">
      <Container>
        <div className="grid gap-xl rounded-xl bg-primary-container p-xl text-surface-bright md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <Heading level={2} className="max-w-[560px] text-surface-bright">
              Catering for events? We&apos;ve got you covered.
            </Heading>
            <p className="mt-md max-w-[560px] text-body-md text-surface-bright/80">
              Corporate breakfasts, private parties, or wellness events. Let us
              bring the bowls to you.
            </p>
          </div>
          <Button
            variant="secondary"
            className="bg-surface-bright text-primary-container"
          >
            <Bike className="mr-sm" size={18} />
            Inquire Now
          </Button>
        </div>
      </Container>
    </AnimatedSection>
  )
}

export function Bowls() {
  return (
    <>
      <PageHeader
        title="OUR BOWLS"
        subtitle="Breakfast bowls crafted with tropical goodness, inspired by the vibrant spirit of Accra."
      />
      <BowlsGrid />
      <BuildYourOwn />
      <MenuBenefits />
      <CateringCta />
    </>
  )
}
