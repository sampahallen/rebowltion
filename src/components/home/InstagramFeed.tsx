import type { FormEvent } from 'react'
import { useState } from 'react'

import { MOCK_BOWLS, MOCK_INGREDIENTS } from '../../data'
import {
  type EmailSubmissionStatus,
  sendEmailSubmission,
} from '../../lib/email'
import { AnimatedSection } from '../ui/AnimatedSection'
import { Container } from '../ui/Container'
import { Heading } from '../ui/Typography'

const feedImages = [
  MOCK_BOWLS[0].image,
  MOCK_BOWLS[1].image,
  MOCK_INGREDIENTS[1].image,
  MOCK_BOWLS[3].image,
]

export function InstagramFeed() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<EmailSubmissionStatus>('idle')

  const submitNewsletter = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('sending')

    try {
      await sendEmailSubmission('Homepage newsletter', { email })
      setEmail('')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <AnimatedSection className="bg-surface py-xxl">
      <Container>
        <div className="mb-xl flex flex-col gap-md md:flex-row md:items-end md:justify-between">
          <div>
            <Heading level={2}>FOLLOW THE REBOWLTION</Heading>
            <p className="mt-sm text-body-md text-primary/70">
              Daily blooms, bowl drops, and coastal breakfast rituals.
            </p>
          </div>
          <p className="font-serif text-[28px] text-secondary">@rebowltion</p>
        </div>
        <div className="grid gap-md sm:grid-cols-2 lg:grid-cols-4">
          {feedImages.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`Rebowltion social post ${index + 1}`}
              className="aspect-square w-full rounded-md object-cover"
            />
          ))}
        </div>
        <form
          className="mx-auto mt-xxl max-w-[760px] rounded-xl bg-secondary-container p-xl text-center"
          onSubmit={submitNewsletter}
        >
          <Heading level={3}>JOIN THE REBOWLTION</Heading>
          <p className="mx-auto mt-sm max-w-[560px] text-body-md text-primary/70">
            Sign up for exclusive menu drops, coastal pop-ups, and breakfast
            tips to fuel your day.
          </p>
          <div className="mt-lg flex flex-col gap-sm sm:flex-row">
            <label htmlFor="home-email" className="sr-only">
              Email address
            </label>
            <input
              id="home-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              required
              className="min-h-[44px] flex-1 rounded-md border border-outline-variant bg-surface-container-lowest px-md"
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="min-h-[44px] rounded-md bg-primary-container px-lg text-label-lg uppercase tracking-wider text-surface-bright"
            >
              Subscribe
            </button>
          </div>
          {status !== 'idle' ? (
            <p className="mt-md text-label-sm text-primary/70" aria-live="polite">
              {status === 'sending'
                ? 'Sending...'
                : status === 'sent'
                  ? 'Thanks for subscribing.'
                  : 'Could not send. Please try again.'}
            </p>
          ) : null}
        </form>
      </Container>
    </AnimatedSection>
  )
}
