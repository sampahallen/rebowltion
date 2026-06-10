import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

import { HERO_IMAGE } from '../../data'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export function HeroSection() {
  return (
    <section
      className="relative flex min-h-screen items-center bg-cover bg-center text-center"
      style={{ backgroundImage: `url(${HERO_IMAGE})` }}
    >
      <div className="absolute inset-0 bg-primary/30" />
      <div className="absolute inset-0 bg-surface/40" />
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-serif text-[64px] font-bold leading-none text-surface-bright text-3d md:text-[120px] md:leading-[0.95] lg:text-[152px]">
            Rebowltion
          </h1>
          <div className="mt-lg text-center">
            <p className="font-serif text-[32px] font-bold uppercase leading-[40px] text-surface-bright text-3d md:text-headline-lg">
              Break Your Routine
            </p>
            <p className="mt-sm font-serif text-[24px] font-semibold text-surface-bright md:text-headline-md">
              Accra&apos;s Breakfast Revolution
            </p>
          </div>
        </motion.div>
        <motion.div
          className="mt-xl flex flex-col items-center justify-center gap-md sm:flex-row"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link to="/bowls">
            <Button variant="primary" as="span">
              Explore Our Bowls
            </Button>
          </Link>
          <Link to="/locations">
            <Button
              variant="secondary"
              as="span"
              className="bg-surface/70 backdrop-blur-sm"
            >
              Order Now
            </Button>
          </Link>
        </motion.div>
      </Container>
    </section>
  )
}
