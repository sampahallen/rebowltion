import {
  Camera,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Sprout,
} from 'lucide-react'
import type { ChangeEvent, FormEvent } from 'react'
import { useState } from 'react'

import { AnimatedSection } from '../components/ui/AnimatedSection'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { Heading } from '../components/ui/Typography'
import { MOCK_BOWLS, MOCK_INGREDIENTS } from '../data'
import {
  type EmailSubmissionStatus,
  sendEmailSubmission,
} from '../lib/email'

function ContactIntro() {
  return (
    <section className="bg-surface-bright py-xxl text-center">
      <Container>
        <Heading level={1}>GET IN TOUCH</Heading>
        <p className="mx-auto mt-md max-w-[720px] text-body-lg text-primary/70">
          We&apos;d love to hear from you. Whether it&apos;s a question about our
          menu or a catering request, reach out and let&apos;s bloom together.
        </p>
      </Container>
    </section>
  )
}

function ContactOptions() {
  const options = [
    {
      title: 'Questions?',
      detail: 'Need a quick answer about our bowls or store hours?',
      action: 'WhatsApp Us',
      icon: MessageSquare,
    },
    {
      title: 'Catering',
      detail: 'Plan your next coastal-inspired event with Rebowltion.',
      action: 'Email Us',
      icon: Mail,
    },
    {
      title: 'Feedback',
      detail: 'Tell us about your experience or just say hello.',
      action: 'Instagram',
      icon: Camera,
    },
  ]

  return (
    <AnimatedSection className="bg-surface-bright pb-xxl">
      <Container>
        <div className="grid gap-lg md:grid-cols-3">
          {options.map(({ title, detail, action, icon: Icon }) => (
            <article
              key={title}
              className="rounded-md border border-outline-variant bg-surface-container-lowest p-xl text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-teal text-secondary">
                <Icon size={24} />
              </div>
              <h2 className="mt-md font-serif text-[28px]">{title}</h2>
              <p className="mt-sm text-body-md text-primary/70">{detail}</p>
              <button
                type="button"
                className="mt-md inline-flex min-h-[44px] items-center justify-center gap-xs text-label-lg uppercase tracking-wider"
              >
                {action}
                <Send size={14} />
              </button>
            </article>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  )
}

function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  })
  const [status, setStatus] = useState<EmailSubmissionStatus>('idle')

  const updateForm = (
    event:
      | ChangeEvent<HTMLInputElement>
      | ChangeEvent<HTMLSelectElement>
      | ChangeEvent<HTMLTextAreaElement>,
  ) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }))
  }

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('sending')

    try {
      await sendEmailSubmission('Contact message', form)
      setForm({
        name: '',
        email: '',
        phone: '',
        subject: 'General Inquiry',
        message: '',
      })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <AnimatedSection className="bg-surface-container py-xxl">
      <Container>
        <div className="text-center">
          <Heading level={2}>SEND US A MESSAGE</Heading>
          <div className="mx-auto mt-md h-px w-[72px] bg-secondary" />
        </div>
        <form className="mx-auto mt-xl grid max-w-[760px] gap-md" onSubmit={submitForm}>
          <div className="grid gap-md md:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="text-label-sm">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                value={form.name}
                onChange={updateForm}
                placeholder="Your name"
                required
                className="mt-xs min-h-[44px] w-full rounded-md border border-outline-variant bg-surface-bright px-md"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="text-label-sm">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={updateForm}
                placeholder="hello@example.com"
                required
                className="mt-xs min-h-[44px] w-full rounded-md border border-outline-variant bg-surface-bright px-md"
              />
            </div>
          </div>

          <div className="grid gap-md md:grid-cols-2">
            <div>
              <label htmlFor="contact-phone" className="text-label-sm">
                Phone
              </label>
              <input
                id="contact-phone"
                name="phone"
                value={form.phone}
                onChange={updateForm}
                placeholder="+233 00 000 0000"
                className="mt-xs min-h-[44px] w-full rounded-md border border-outline-variant bg-surface-bright px-md"
              />
            </div>
            <div>
              <label htmlFor="contact-subject" className="text-label-sm">
                Subject
              </label>
              <select
                id="contact-subject"
                name="subject"
                value={form.subject}
                onChange={updateForm}
                className="mt-xs min-h-[44px] w-full rounded-md border border-outline-variant bg-surface-bright px-md"
              >
                <option>General Inquiry</option>
                <option>Catering</option>
                <option>Feedback</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="text-label-sm">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              value={form.message}
              onChange={updateForm}
              placeholder="How can we help?"
              required
              className="mt-xs w-full rounded-md border border-outline-variant bg-surface-bright px-md py-sm"
            />
          </div>
          <Button
            variant="primary"
            type="submit"
            className="w-full"
            disabled={status === 'sending'}
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </Button>
          {status !== 'idle' ? (
            <p className="text-center text-label-sm text-primary/70" aria-live="polite">
              {status === 'sent'
                ? 'Thanks. Your message has been sent.'
                : status === 'error'
                  ? 'Could not send. Please try again.'
                  : 'Sending your message...'}
            </p>
          ) : null}
        </form>
      </Container>
    </AnimatedSection>
  )
}

function BloomFeed() {
  const images = [
    MOCK_BOWLS[0].image,
    MOCK_BOWLS[1].image,
    MOCK_INGREDIENTS[1].image,
    MOCK_BOWLS[3].image,
  ]

  return (
    <AnimatedSection className="bg-surface-bright py-xxl">
      <Container>
        <div className="mb-xl flex flex-col gap-md md:flex-row md:items-end md:justify-between">
          <div>
            <Heading level={2}>BLOOM WITH US</Heading>
            <p className="mt-sm text-body-md text-primary/70">
              Follow our journey and daily specials.
            </p>
          </div>
          <p className="font-serif text-[28px] text-secondary">@rebowltion</p>
        </div>
        <div className="grid gap-md sm:grid-cols-2 lg:grid-cols-4">
          {images.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`Rebowltion bloom post ${index + 1}`}
              className="aspect-square w-full rounded-md object-cover"
            />
          ))}
        </div>
      </Container>
    </AnimatedSection>
  )
}

function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<EmailSubmissionStatus>('idle')

  const submitNewsletter = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('sending')

    try {
      await sendEmailSubmission('Contact newsletter', { email })
      setEmail('')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <AnimatedSection className="bg-surface-bright pb-xxl">
      <Container>
        <form
          className="rounded-xl bg-primary-container p-xl text-center text-surface-bright"
          onSubmit={submitNewsletter}
        >
          <Sprout className="mx-auto mb-md text-accent-teal" size={34} />
          <Heading level={2} className="text-surface-bright">
            STAY IN THE LOOP
          </Heading>
          <p className="mx-auto mt-md max-w-[620px] text-body-md text-surface-bright/80">
            Get seasonal menu updates, event invites, and a little bit of
            coastal sunshine delivered to your inbox.
          </p>
          <div className="mx-auto mt-xl flex max-w-[660px] flex-col gap-md sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              required
              className="min-h-[44px] flex-1 rounded-md border border-surface-bright/30 bg-surface-bright/10 px-md text-surface-bright placeholder:text-surface-bright/65"
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="min-h-[44px] rounded-md bg-surface-bright px-lg text-label-lg uppercase tracking-wider text-primary"
            >
              Subscribe
            </button>
          </div>
          {status !== 'idle' ? (
            <p className="mt-md text-label-sm text-surface-bright/75" aria-live="polite">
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

function ContactLocation() {
  return (
    <AnimatedSection className="bg-surface-bright py-xxl">
      <Container>
        <div className="grid items-center gap-xl md:grid-cols-2">
          <div>
            <Heading level={2}>FIND US IN ACCRA</Heading>
            <div className="mt-lg grid gap-lg">
              <div className="flex gap-md">
                <MapPin className="text-secondary" size={22} />
                <div>
                  <p className="text-label-lg uppercase tracking-wider">
                    Our Flagship
                  </p>
                  <p className="mt-xs text-body-md text-primary/70">
                    12th Lane, Osu
                    <br />
                    Accra, Ghana
                  </p>
                </div>
              </div>
              <div className="flex gap-md">
                <Phone className="text-secondary" size={22} />
                <div>
                  <p className="text-label-lg uppercase tracking-wider">Hours</p>
                  <p className="mt-xs text-body-md text-primary/70">
                    Mon-Sat: 9:00 AM - 8:00 PM
                    <br />
                    Sunday: 10:00 AM - 6:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-surface-container-high">
            <div className="relative h-[260px] w-[150px] rounded-[28px] border-[10px] border-surface-container-lowest bg-surface-dim">
              <div className="absolute inset-lg rounded bg-surface-container-high" />
              <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary-container text-surface-bright">
                <MapPin size={22} />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </AnimatedSection>
  )
}

export function Contact() {
  return (
    <>
      <ContactIntro />
      <ContactOptions />
      <ContactForm />
      <BloomFeed />
      <NewsletterSection />
      <ContactLocation />
    </>
  )
}
