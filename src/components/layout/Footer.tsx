import { Mail } from 'lucide-react'
import type { FormEvent } from 'react'
import { useState } from 'react'
import { FaInstagram, FaTiktok } from 'react-icons/fa'
import { Link } from 'react-router-dom'

import {
  type EmailSubmissionStatus,
  sendEmailSubmission,
} from '../../lib/email'
import { Container } from '../ui/Container'

const quickLinks = [
  { label: 'Our Bowls', to: '/bowls' },
  { label: 'Ingredients', to: '/ingredients' },
  { label: 'Locations', to: '/locations' },
  { label: 'Contact', to: '/contact' },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<EmailSubmissionStatus>('idle')

  const submitNewsletter = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('sending')

    try {
      await sendEmailSubmission('Footer newsletter', { email })
      setEmail('')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <footer className="bg-primary-container py-xl text-surface-bright">
      <Container>
        <div className="grid gap-xl md:grid-cols-[1.2fr_0.8fr_1fr]">
          <div>
            <Link
              to="/"
              className="font-serif text-[28px] font-bold leading-none text-surface-bright"
            >
              Rebowltion
            </Link>
            <p className="mt-md max-w-[260px] text-label-sm text-surface-bright/80">
              Accra&apos;s premium breakfast bowl experience. Fresh, local,
              revolutionary.
            </p>
            <div className="mt-md flex gap-sm">
              <a
                href="https://www.instagram.com/"
                aria-label="Instagram"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded bg-surface-bright/10 text-[18px]"
              >
                <FaInstagram aria-hidden="true" />
              </a>
              <a
                href="https://www.tiktok.com/"
                aria-label="TikTok"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded bg-surface-bright/10 text-[18px]"
              >
                <FaTiktok aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-label-lg uppercase tracking-wider">Quick Links</p>
            <div className="mt-md grid gap-xs">
              {quickLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-label-sm text-surface-bright/80 hover:text-surface-bright"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <form className="grid gap-md" onSubmit={submitNewsletter}>
            <label
              htmlFor="footer-email"
              className="text-label-lg uppercase tracking-wider"
            >
              Newsletter
            </label>
            <p className="text-label-sm text-surface-bright/80">
              Seasonal drops and breakfast notes from Accra.
            </p>
            <div className="flex gap-sm">
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your email"
                required
                className="min-h-[44px] min-w-0 flex-1 rounded-md border border-surface-bright/30 bg-surface-bright/10 px-md text-label-sm text-surface-bright placeholder:text-surface-bright/60"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                disabled={status === 'sending'}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md bg-surface-bright px-md text-primary"
              >
                <Mail size={18} />
              </button>
            </div>
            {status !== 'idle' ? (
              <p className="text-label-sm text-surface-bright/75" aria-live="polite">
                {status === 'sending'
                  ? 'Sending...'
                  : status === 'sent'
                    ? 'Thanks for subscribing.'
                    : 'Could not send. Please try again.'}
              </p>
            ) : null}
          </form>
        </div>

        <div className="mt-xl flex flex-col gap-md border-t border-surface-bright/20 pt-md text-label-sm text-surface-bright/70 md:flex-row md:items-center md:justify-between">
          <p>Copyright 2026 Rebowltion. Made in Accra.</p>
          <div className="flex gap-lg">
            <Link to="/contact">Privacy Policy</Link>
            <Link to="/contact">Terms of Service</Link>
            <Link to="/locations">FAQ</Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}
