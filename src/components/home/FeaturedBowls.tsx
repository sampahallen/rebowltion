import { Link } from 'react-router-dom'

import { MOCK_BOWLS } from '../../data'
import { BowlCard } from '../cards/BowlCard'
import { AnimatedSection } from '../ui/AnimatedSection'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Heading, Label } from '../ui/Typography'

export function FeaturedBowls() {
  return (
    <AnimatedSection className="bg-surface-bright py-xxl">
      <Container>
        <div className="text-center">
          <Label className="text-secondary">The Collection</Label>
          <Heading level={2} className="mt-xs">
            FEATURED BOWLS
          </Heading>
        </div>
        <div className="mt-xl grid gap-lg md:grid-cols-2">
          {MOCK_BOWLS.slice(0, 2).map((bowl) => (
            <BowlCard key={bowl.id} bowl={bowl} />
          ))}
        </div>
        <div className="mt-xl text-center">
          <Link to="/bowls">
            <Button variant="primary" as="span">
              View Full Menu
            </Button>
          </Link>
        </div>
      </Container>
    </AnimatedSection>
  )
}
