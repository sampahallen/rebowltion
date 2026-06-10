import { MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

import { AnimatedSection } from '../ui/AnimatedSection'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Heading } from '../ui/Typography'

export function AccraLocator() {
  return (
    <AnimatedSection className="bg-surface-bright py-xxl">
      <Container>
        <div className="grid items-center gap-xl md:grid-cols-2">
          <div>
            <Heading level={2}>FIND US IN ACCRA</Heading>
            <p className="mt-md max-w-[460px] text-body-md text-primary/75">
              Osu, Ringway Estates, behind the Fire Service, Accra.
            </p>
            <div className="mt-lg flex flex-wrap gap-sm">
              {['Osu', 'Bolt Food', 'Jumia Food'].map((item) => (
                <span
                  key={item}
                  className="rounded bg-surface-container-high px-sm py-xs text-label-sm"
                >
                  {item}
                </span>
              ))}
            </div>
            <Link to="/locations" className="mt-lg inline-flex">
              <Button variant="primary" as="span">
                Get Directions
              </Button>
            </Link>
          </div>

          <div className="flex aspect-[4/3] items-center justify-center rounded-md bg-surface-container-high text-outline">
            <div className="text-center">
              <MapPin className="mx-auto mb-sm text-secondary" size={42} />
              <p className="text-label-sm uppercase tracking-wider">
                Interactive map coming soon
              </p>
            </div>
          </div>
        </div>
      </Container>
    </AnimatedSection>
  )
}
