import {
  Calendar,
  ChevronDown,
  CreditCard,
  MapPin,
  MessageSquare,
  PackageCheck,
  Phone,
  Send,
  SlidersHorizontal,
  Utensils,
} from 'lucide-react'
import type { ChangeEvent, FormEvent } from 'react'
import { useState } from 'react'

import { AnimatedSection } from '../components/ui/AnimatedSection'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { Heading } from '../components/ui/Typography'
import { HERO_IMAGE } from '../data'
import {
  type EmailSubmissionStatus,
  sendEmailSubmission,
} from '../lib/email'

const tabs = ['Delivery', 'Pickup', 'Catering'] as const
type OrderingTab = (typeof tabs)[number]

function LocationsHero() {
  return (
    <section
      className="relative flex min-h-[62vh] items-center justify-center bg-cover bg-center text-center"
      style={{ backgroundImage: `url(${HERO_IMAGE})` }}
    >
      <div className="absolute inset-0 bg-primary/35" />
      <Container className="relative z-10">
        <Heading level={1} className="text-surface-bright">
          FIND US
        </Heading>
        <p className="mt-md text-body-lg text-surface-bright">
          Multiple ways to get your Rebowltion fix.
        </p>
      </Container>
    </section>
  )
}

function OrderingTabs() {
  const [activeTab, setActiveTab] = useState<OrderingTab>('Delivery')

  return (
    <AnimatedSection className="bg-surface-bright py-xxl">
      <Container>
        <div className="mx-auto flex max-w-[420px] rounded-md bg-surface-container-high p-xs">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`min-h-[44px] flex-1 rounded-md text-body-md transition-colors ${
                activeTab === tab
                  ? 'bg-primary-container text-surface-bright'
                  : 'text-primary/70'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Delivery' ? <DeliveryPanel /> : null}
        {activeTab === 'Pickup' ? <PickupPanel /> : null}
        {activeTab === 'Catering' ? <CateringForm /> : null}
      </Container>
    </AnimatedSection>
  )
}

function DeliveryPanel() {
  const cards = [
    {
      title: 'Partner Apps',
      detail: 'Find us on your favorite local platforms for lightning-fast delivery.',
      icon: Send,
    },
    {
      title: 'Order Direct & Save',
      detail:
        'Chat directly with us on WhatsApp for lower fees and exclusive daily specials.',
      icon: MessageSquare,
      featured: true,
    },
    {
      title: 'Daily Subscription',
      detail: 'Fuel your work week with healthy lunch subscription plans.',
      icon: Calendar,
    },
  ]

  return (
    <div className="mt-xl grid gap-lg md:grid-cols-3">
      {cards.map(({ title, detail, icon: Icon, featured }) => (
        <article
          key={title}
          className={`relative rounded-md border border-outline-variant p-xl text-center ${
            featured
              ? 'bg-primary-container text-surface-bright'
              : 'bg-surface-container-low'
          }`}
        >
          {featured ? (
            <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary px-md py-xs text-label-lg uppercase tracking-wider text-surface-bright">
              Most Popular
            </span>
          ) : null}
          <div
            className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
              featured ? 'bg-surface-bright/15' : 'bg-accent-teal'
            }`}
          >
            <Icon size={28} />
          </div>
          <h3 className="mt-lg font-serif text-[24px]">{title}</h3>
          <p
            className={`mt-md text-body-md ${
              featured ? 'text-surface-bright/80' : 'text-primary/70'
            }`}
          >
            {detail}
          </p>
          <Button
            variant={featured ? 'secondary' : 'text'}
            className={featured ? 'mt-lg w-full bg-surface-bright text-primary' : 'mt-lg'}
          >
            {featured ? 'WhatsApp Order' : 'Learn More'}
          </Button>
        </article>
      ))}
    </div>
  )
}

function PickupPanel() {
  const locations = [
    {
      name: 'Osu Flagship',
      address: '12th Lane, Osu, Accra',
      hours: 'Mon-Sat: 9:00 AM - 8:00 PM',
    },
    {
      name: 'Airport Residential',
      address: 'Near Airport Residential, Accra',
      hours: 'Mon-Sat: 8:00 AM - 7:00 PM',
    },
  ]

  return (
    <div className="mt-xl grid gap-lg md:grid-cols-2">
      {locations.map((location) => (
        <article
          key={location.name}
          className="rounded-md border border-outline-variant bg-surface-container-low p-lg"
        >
          <div className="flex items-start gap-md">
            <div className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-accent-teal text-secondary">
              <MapPin size={20} />
            </div>
            <div>
              <h3 className="font-serif text-[26px]">{location.name}</h3>
              <p className="mt-xs text-body-md text-primary/70">
                {location.address}
              </p>
              <p className="mt-xs text-label-lg uppercase tracking-wider text-primary/65">
                {location.hours}
              </p>
            </div>
          </div>
          <div className="mt-lg flex aspect-[16/9] items-center justify-center rounded-md bg-surface-container-high text-outline">
            <MapPin className="text-secondary" size={36} />
          </div>
        </article>
      ))}
    </div>
  )
}

function CateringForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    eventType: 'Corporate Breakfast',
    guestCount: '',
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

  const submitCatering = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('sending')

    try {
      await sendEmailSubmission('Catering inquiry', form)
      setForm({
        name: '',
        email: '',
        eventType: 'Corporate Breakfast',
        guestCount: '',
        message: '',
      })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form
      className="mx-auto mt-xl grid max-w-[760px] gap-md rounded-md border border-outline-variant bg-surface-container-low p-lg"
      onSubmit={submitCatering}
    >
      <div className="grid gap-md md:grid-cols-2">
        <div>
          <label htmlFor="catering-name" className="text-label-sm">
            Name
          </label>
          <input
            id="catering-name"
            name="name"
            value={form.name}
            onChange={updateForm}
            className="mt-xs min-h-[44px] w-full rounded-md border border-outline-variant bg-surface-container-lowest px-md"
            placeholder="Your name"
            required
          />
        </div>
        <div>
          <label htmlFor="catering-email" className="text-label-sm">
            Email
          </label>
          <input
            id="catering-email"
            name="email"
            type="email"
            value={form.email}
            onChange={updateForm}
            className="mt-xs min-h-[44px] w-full rounded-md border border-outline-variant bg-surface-container-lowest px-md"
            placeholder="hello@example.com"
            required
          />
        </div>
      </div>
      <div className="grid gap-md md:grid-cols-2">
        <div>
          <label htmlFor="event-type" className="text-label-sm">
            Event Type
          </label>
          <select
            id="event-type"
            name="eventType"
            value={form.eventType}
            onChange={updateForm}
            className="mt-xs min-h-[44px] w-full rounded-md border border-outline-variant bg-surface-container-lowest px-md"
          >
            <option>Corporate Breakfast</option>
            <option>Private Event</option>
            <option>Wellness Workshop</option>
          </select>
        </div>
        <div>
          <label htmlFor="guest-count" className="text-label-sm">
            Guest Count
          </label>
          <input
            id="guest-count"
            name="guestCount"
            type="number"
            min="10"
            value={form.guestCount}
            onChange={updateForm}
            className="mt-xs min-h-[44px] w-full rounded-md border border-outline-variant bg-surface-container-lowest px-md"
            placeholder="50"
            required
          />
        </div>
      </div>
      <div>
        <label htmlFor="catering-message" className="text-label-sm">
          Message
        </label>
        <textarea
          id="catering-message"
          name="message"
          rows={5}
          value={form.message}
          onChange={updateForm}
          className="mt-xs w-full rounded-md border border-outline-variant bg-surface-container-lowest px-md py-sm"
          placeholder="Tell us about your event"
          required
        />
      </div>
      <Button
        variant="primary"
        type="submit"
        className="w-full"
        disabled={status === 'sending'}
      >
        {status === 'sending' ? 'Sending...' : 'Send Catering Inquiry'}
      </Button>
      {status !== 'idle' ? (
        <p className="text-center text-label-sm text-primary/70" aria-live="polite">
          {status === 'sent'
            ? 'Thanks. Your catering inquiry has been sent.'
            : status === 'error'
              ? 'Could not send. Please try again.'
              : 'Sending your inquiry...'}
        </p>
      ) : null}
    </form>
  )
}

const steps = [
  { title: 'Choose', detail: 'Browse seasonal chef-crafted bowls.', icon: Utensils },
  { title: 'Select', detail: 'Customize base, proteins, and toppings.', icon: SlidersHorizontal },
  { title: 'Complete', detail: 'Pay securely via app, card, or mobile money.', icon: CreditCard },
  { title: 'Enjoy', detail: 'Pick up or receive your fresh bowl in minutes.', icon: PackageCheck },
]

function HowToRebowl() {
  return (
    <AnimatedSection className="bg-secondary-container py-xxl">
      <Container>
        <div className="text-center">
          <h2 className="font-serif text-[28px] text-primary">How to Rebowl</h2>
          <p className="mt-sm text-body-md text-primary/70">
            Seamlessly simple from screen to spoon.
          </p>
        </div>
        <div className="mt-xl grid gap-lg md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, detail, icon: Icon }, index) => (
            <article
              key={title}
              className="rounded-md bg-surface-container-lowest/55 p-lg"
            >
              <div className="flex items-start justify-between">
                <div className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-primary-container text-surface-bright">
                  <Icon size={20} />
                </div>
                <span className="text-label-sm text-primary/25">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-lg font-serif text-[22px]">{title}</h3>
              <p className="mt-sm text-body-md text-primary/70">{detail}</p>
            </article>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  )
}

function SupportFaq() {
  const [openQuestion, setOpenQuestion] = useState(0)
  const questions = [
    {
      question: 'What are your delivery hours?',
      answer:
        'Delivery runs daily from 8:00 AM to 8:00 PM, with limited early breakfast slots available for Osu and Airport Residential.',
    },
    {
      question: 'Can I customize my bowl for delivery?',
      answer:
        'Yes. Choose your base, fruit, toppings, and boosts before checkout. We will package sauces and crunchy toppings separately where needed.',
    },
    {
      question: 'Do you offer corporate discounts?',
      answer:
        'Yes. Teams ordering 10 or more bowls can request recurring breakfast plans, custom menus, and volume pricing.',
    },
  ]

  return (
    <AnimatedSection className="bg-surface-bright py-xxl">
      <Container>
        <div className="grid gap-xl md:grid-cols-2">
          <div>
            <h2 className="font-serif text-[26px] text-primary">
              Common Questions
            </h2>
            <div className="mt-lg grid gap-md">
              {questions.map((item, index) => (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-md bg-surface-container"
                >
                  <button
                    type="button"
                    aria-expanded={openQuestion === index}
                    onClick={() =>
                      setOpenQuestion((current) =>
                        current === index ? -1 : index,
                      )
                    }
                    className="flex min-h-[64px] w-full items-center justify-between px-md text-left text-body-md"
                  >
                    {item.question}
                    <ChevronDown
                      size={18}
                      className={`shrink-0 transition-transform ${
                        openQuestion === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openQuestion === index ? (
                    <div className="border-t border-outline-variant px-md py-md text-body-md text-primary/70">
                      {item.answer}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-md bg-surface-container-low p-xl">
            <h3 className="font-serif text-[24px]">Need more help?</h3>
            <p className="mt-md text-body-md text-primary/70">
              Our customer success team is online from 8am to 10pm daily to
              assist with your orders.
            </p>
            <div className="mt-lg grid gap-md">
              {[
                ['Phone Support', '+233 555 123 456', Phone],
                ['WhatsApp', 'Chat with us now', MessageSquare],
                ['Email', 'hello@rebowltion.com', Send],
              ].map(([label, value, Icon]) => (
                <div key={String(label)} className="flex items-center gap-md">
                  <span className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-surface-container-lowest">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-body-md text-primary/70">{String(label)}</p>
                    <p className="text-body-md font-semibold">{String(value)}</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </Container>
    </AnimatedSection>
  )
}

export function Locations() {
  return (
    <>
      <LocationsHero />
      <OrderingTabs />
      <HowToRebowl />
      <SupportFaq />
    </>
  )
}
