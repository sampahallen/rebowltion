import { Banana, Citrus, Nut, TreePalm } from 'lucide-react'
import { Link } from 'react-router-dom'

import { AnimatedSection } from '../ui/AnimatedSection'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Heading } from '../ui/Typography'

const ingredients = [
  { label: 'Local Nuts', icon: Nut },
  { label: 'Bananas', icon: Banana },
  { label: 'Coastal Coconuts', icon: TreePalm },
  { label: 'Wild Mangoes', icon: Citrus },
]

export function IngredientsBand() {
  return (
    <AnimatedSection className="bg-primary-container py-xxl text-surface-bright">
      <Container>
        <div className="grid gap-xl md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <Heading level={2} className="max-w-[560px] text-surface-bright">
              REAL TROPICAL INGREDIENTS.
            </Heading>
            <p className="mt-md max-w-[560px] text-body-md text-surface-bright/80">
              Hand-picked from the lush gardens of Ghana. No additives, no
              preservatives, just pure, earthy vibrance.
            </p>
          </div>
          <Link to="/ingredients">
            <Button
              variant="secondary"
              as="span"
              className="border-surface-bright text-primary-container hover:bg-surface-bright/10"
            >
              View All Ingredients
            </Button>
          </Link>
        </div>
        <div className="mt-xl grid gap-md sm:grid-cols-2 lg:grid-cols-4">
          {ingredients.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="rounded border border-surface-bright/20 bg-surface-bright/5 p-md text-center"
            >
              <Icon className="mx-auto" size={22} />
              <p className="mt-sm text-label-lg uppercase tracking-wider">
                {label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  )
}
