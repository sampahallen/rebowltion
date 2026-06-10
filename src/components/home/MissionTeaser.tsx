import { CheckCircle2, Leaf, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

import { MOCK_INGREDIENTS } from '../../data'
import { Button } from '../ui/Button'
import { AnimatedSection } from '../ui/AnimatedSection'
import { Container } from '../ui/Container'
import { Heading } from '../ui/Typography'

const proofPoints = [
  { label: '100% locally sourced ingredients', icon: Leaf },
  { label: 'Zero refined sugars', icon: CheckCircle2 },
  { label: 'Crafted with artisanal care', icon: ShieldCheck },
]

export function MissionTeaser() {
  return (
    <AnimatedSection className="bg-surface-bright py-xxl">
      <Container>
        <div className="grid items-center gap-xl md:grid-cols-2">
          <div>
            <Heading level={2}>PRESENTING ACCRA&apos;S BREAKFAST REVOLUTION</Heading>
            <p className="mt-lg max-w-[560px] text-body-md text-primary/75">
              We believe breakfast should be more than just a meal. It should be
              an awakening. Rebowltion brings together the raw energy of West
              African coastal life and the nutritional density of tropical
              superfoods.
            </p>
            <div className="mt-lg grid gap-sm">
              {proofPoints.map(({ label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-sm">
                  <Icon size={18} className="text-secondary" />
                  <span className="text-label-sm uppercase tracking-wider">
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <Link to="/about" className="mt-lg inline-flex">
              <Button variant="text" as="span">
                Read Our Story
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-md rounded-md border border-outline-variant bg-surface-container-low p-md">
            {MOCK_INGREDIENTS.map((ingredient) => (
              <img
                key={ingredient.id}
                src={ingredient.image}
                alt={ingredient.name}
                className="aspect-[4/3] w-full rounded-md object-cover"
              />
            ))}
          </div>
        </div>
      </Container>
    </AnimatedSection>
  )
}
