import {
  CheckCircle2,
  CloudRain,
  Leaf,
  MapPin,
  ShieldCheck,
  Sprout,
  Sun,
  Wind,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import { IngredientCard } from '../components/cards/IngredientCard'
import { AnimatedSection } from '../components/ui/AnimatedSection'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { Heading, Label } from '../components/ui/Typography'
import { MOCK_INGREDIENTS } from '../data'

function IngredientsHero() {
  return (
    <section className="bg-surface-container py-lg">
      <Container>
        <div className="relative grid gap-md overflow-hidden rounded-md md:grid-cols-4">
          {MOCK_INGREDIENTS.map((ingredient, index) => (
            <img
              key={ingredient.id}
              src={ingredient.image}
              alt={ingredient.name}
              className={`h-[220px] w-full rounded-md object-cover md:h-[320px] ${
                index % 2 === 0 ? 'md:translate-y-lg' : ''
              }`}
            />
          ))}
          <div className="absolute inset-0 flex items-center justify-center bg-primary/20 p-lg text-center">
            <div>
              <Heading level={1} className="text-surface-bright">
                REAL TROPICAL INGREDIENTS
              </Heading>
              <p className="mx-auto mt-sm max-w-[700px] text-body-md text-surface-bright">
                Sourced directly from the rich soils of Ghana, each ingredient is
                handpicked and served with intention.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Commitment() {
  return (
    <AnimatedSection className="bg-surface-bright py-xxl text-center">
      <Container>
        <Label className="text-secondary">Our Commitment</Label>
        <Heading level={2} className="mt-sm">
          Transparency in Every Seed
        </Heading>
        <p className="mx-auto mt-md max-w-[720px] text-body-md text-primary/70">
          We believe that great food starts with radical transparency. By
          partnering directly with small-scale Ghanaian farmers, we ensure that
          every ingredient in your bowl is not only fresh but also ethically
          sourced and seasonally relevant.
        </p>
      </Container>
    </AnimatedSection>
  )
}

function IngredientGrid() {
  return (
    <AnimatedSection className="bg-surface py-xxl">
      <Container>
        <div className="grid gap-lg sm:grid-cols-2 lg:grid-cols-4">
          {MOCK_INGREDIENTS.map((ingredient) => (
            <IngredientCard key={ingredient.id} ingredient={ingredient} />
          ))}
        </div>
      </Container>
    </AnimatedSection>
  )
}

function SourcingMap() {
  const origins = [
    'Coastal Strip: Salt-kissed coconut and papaya',
    'Volta Basin: Lush bananas and ginger',
    'Eastern Highlands: Sweetest pineapple',
  ]

  return (
    <AnimatedSection className="bg-surface-bright py-xxl">
      <Container>
        <div className="grid items-center gap-xl md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Label className="text-secondary">Traceable Origins</Label>
            <Heading level={2} className="mt-sm">
              Mapping Ghana&apos;s Bounty
            </Heading>
            <p className="mt-md text-body-md text-primary/70">
              Our sourcing map is a tribute to the regions that feed us. From
              the humid tropical forests of the West to the fertile savannahs of
              the North, we travel the length of Ghana to bring you the finest
              seasonal produce.
            </p>
            <div className="mt-lg grid gap-sm">
              {origins.map((origin) => (
                <div key={origin} className="flex gap-sm">
                  <MapPin className="mt-xs text-secondary" size={18} />
                  <p className="text-body-md text-primary/75">{origin}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[420px] rounded-md bg-[#78988d] p-xl">
            <div className="absolute left-1/2 top-1/2 h-[300px] w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-[45%_55%_48%_52%] bg-primary-fixed shadow-[12px_12px_0_#5f857c]">
              <div className="absolute left-[45%] top-[20%] h-[42%] w-[42%] rounded-[50%] border-l border-t border-primary-container/30" />
              <div className="absolute bottom-[18%] left-[30%] h-[34%] w-[48%] rounded-[50%] border-b border-r border-primary-container/30" />
              <MapPin className="absolute left-[48%] top-[42%] text-secondary" />
              <MapPin className="absolute bottom-[20%] left-[38%] text-secondary" />
            </div>
          </div>
        </div>
      </Container>
    </AnimatedSection>
  )
}

const seasons = [
  {
    period: 'Dec-Feb',
    title: 'Harmattan Dry Spell',
    detail: 'Cool, dusty mornings call for citrus, nuts, and naturally sweet bowls.',
    icon: Wind,
  },
  {
    period: 'Mar-Jun',
    title: 'Major Rains',
    detail: 'Mango, avocado, and fresh greens come alive as the farms bloom.',
    icon: CloudRain,
  },
  {
    period: 'Jul-Aug',
    title: 'Cool Coastal Break',
    detail: 'Banana, coconut, and pineapple keep the menu bright and steady.',
    icon: Sun,
  },
  {
    period: 'Sep-Nov',
    title: 'Minor Rains Harvest',
    detail: 'Papaya, cocoa, and tropical fruit return with lush late-year energy.',
    icon: Sprout,
  },
]

function SeasonalRhythm() {
  return (
    <AnimatedSection className="bg-primary-container py-xxl text-surface-bright">
      <Container className="text-center">
        <Heading level={2} className="text-surface-bright">
          The Seasonal Rhythm
        </Heading>
        <p className="mx-auto mt-sm max-w-[760px] text-body-md text-surface-bright/80">
          We commit to seasonal eating because nature knows best. Our menu
          shifts subtly with the rains and the sun.
        </p>
        <div className="mt-xl grid gap-md sm:grid-cols-2 lg:grid-cols-4">
          {seasons.map(({ period, title, detail, icon: Icon }) => (
            <article
              key={title}
              className="rounded-md border border-surface-bright/20 p-lg"
            >
              <p className="text-label-sm uppercase tracking-wider text-surface-bright/60">
                {period}
              </p>
              <h3 className="mt-xs font-serif text-[24px] leading-[30px]">
                {title}
              </h3>
              <p className="mt-sm min-h-[72px] text-label-sm text-surface-bright/75">
                {detail}
              </p>
              <Icon className="mx-auto mt-md" size={22} />
            </article>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  )
}

const promises = [
  {
    title: 'No Processed Sugars',
    detail: 'The sweetness in our bowls comes solely from whole, ripe fruits.',
    icon: Leaf,
  },
  {
    title: 'Organic Practices',
    detail: 'We prioritize organic farming methods that respect Ghanaian soil.',
    icon: Sprout,
  },
  {
    title: 'Supporting Local',
    detail: 'Every cedi spent with us strengthens relationships with farmers.',
    icon: ShieldCheck,
  },
]

function IngredientPromises() {
  return (
    <AnimatedSection className="bg-surface-bright py-xl">
      <Container>
        <div className="grid gap-lg md:grid-cols-3">
          {promises.map(({ title, detail, icon: Icon }) => (
            <article key={title} className="text-center">
              <Icon className="mx-auto text-secondary" size={28} />
              <h3 className="mt-md font-serif text-[24px]">{title}</h3>
              <p className="mx-auto mt-sm max-w-[300px] text-body-md text-primary/70">
                {detail}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  )
}

function AllergenTable() {
  const rows = [
    ['Ghanaian Papaya', true, true, true, true],
    ['Coconut Milk Base', true, true, true, true],
    ['House Granola', true, true, false, true],
    ['Local Wild Honey', true, true, true, false],
  ]

  return (
    <AnimatedSection className="bg-surface-container py-xxl">
      <Container>
        <div className="text-center">
          <Heading level={2}>Mindful Eating</Heading>
          <p className="mt-sm text-body-md text-primary/70">
            Detailed allergen information for our core tropical base ingredients.
          </p>
        </div>
        <div className="mt-xl overflow-x-auto rounded-md border border-outline-variant bg-surface-container-lowest">
          <table className="w-full min-w-[640px] text-left text-body-md">
            <thead className="bg-surface-container-high">
              <tr>
                {['Ingredient', 'Gluten Free', 'Dairy Free', 'Nut Free', 'Vegan'].map(
                  (header) => (
                    <th key={header} className="px-md py-sm font-semibold">
                      {header}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {rows.map(([ingredient, ...checks]) => (
                <tr key={String(ingredient)} className="border-t border-outline-variant">
                  <td className="px-md py-sm">{String(ingredient)}</td>
                  {checks.map((value, index) => (
                    <td key={index} className="px-md py-sm">
                      <CheckCircle2
                        size={18}
                        className={value ? 'text-secondary' : 'text-[#b94a48]'}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </AnimatedSection>
  )
}

function TasteCta() {
  return (
    <AnimatedSection className="bg-surface-bright py-xxl text-center">
      <Container>
        <Heading level={2}>Taste the difference.</Heading>
        <p className="mx-auto mt-sm max-w-[560px] text-body-md text-primary/70">
          Experience the vibrant energy of Ghana&apos;s finest ingredients in
          every bite.
        </p>
        <div className="mt-lg flex flex-col justify-center gap-md sm:flex-row">
          <Link to="/bowls">
            <Button variant="primary" as="span">
              Order Your Bowl
            </Button>
          </Link>
          <Link to="/locations">
            <Button variant="secondary" as="span">
              Find a Location
            </Button>
          </Link>
        </div>
      </Container>
    </AnimatedSection>
  )
}

export function Ingredients() {
  return (
    <>
      <IngredientsHero />
      <Commitment />
      <IngredientGrid />
      <SourcingMap />
      <SeasonalRhythm />
      <IngredientPromises />
      <AllergenTable />
      <TasteCta />
    </>
  )
}
