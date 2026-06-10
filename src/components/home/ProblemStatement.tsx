import { AnimatedSection } from '../ui/AnimatedSection'
import { Container } from '../ui/Container'
import { Heading } from '../ui/Typography'

export function ProblemStatement() {
  return (
    <AnimatedSection className="bg-surface py-xxl text-center">
      <Container>
        <Heading level={2} className="mx-auto max-w-[680px]">
          STILL EATING THE SAME THING EVERY MORNING?
        </Heading>
        <div className="mx-auto mt-lg h-px w-[72px] bg-primary" />
        <p className="mx-auto mt-lg max-w-[700px] text-body-md text-primary/70">
          It&apos;s time to disrupt the monotony with vibrant, locally-sourced
          power bowls designed to fuel your Accra hustle.
        </p>
      </Container>
    </AnimatedSection>
  )
}
