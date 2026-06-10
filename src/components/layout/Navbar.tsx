import { Menu, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Our Bowls', to: '/bowls' },
  { label: 'Story', to: '/about' },
  { label: 'Ingredients', to: '/ingredients' },
  { label: 'Locations', to: '/locations' },
  { label: 'Contact', to: '/contact' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant bg-surface/90 backdrop-blur-md">
      <Container className="flex min-h-[64px] items-center justify-between gap-md">
        <Link
          to="/"
          className="font-serif text-[26px] font-bold leading-none text-primary text-3d"
          onClick={() => setIsOpen(false)}
        >
          Rebowltion
        </Link>

        <nav className="hidden items-center gap-xl md:flex" aria-label="Primary">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `border-b py-sm text-label-sm transition-colors ${
                  isActive
                    ? 'border-secondary text-primary'
                    : 'border-transparent text-primary/80 hover:text-primary'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button variant="primary" className="min-h-[40px] px-md py-xs">
            Order Now
          </Button>
        </div>

        <button
          type="button"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-outline-variant md:hidden"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {isOpen ? (
        <nav
          className="border-t border-outline-variant bg-surface-container-lowest px-lg py-md md:hidden"
          aria-label="Mobile primary"
        >
          <div className="flex flex-col gap-sm">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-md py-sm text-body-md ${
                    isActive
                      ? 'bg-surface-container-high text-primary'
                      : 'text-primary/80'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Button variant="primary" className="mt-sm">
              <ShoppingBag size={18} />
              <span className="ml-sm">Order Now</span>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
