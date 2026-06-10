import { motion } from 'framer-motion'

import { Container } from '../ui/Container'
import { Heading } from '../ui/Typography'

interface PageHeaderProps {
  title: string
  subtitle: string
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section className="flex min-h-[40vh] items-center bg-surface-container py-xxl">
      <Container className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <Heading level={1}>{title}</Heading>
          <p className="mx-auto mt-md max-w-[560px] text-body-lg text-primary/75">
            {subtitle}
          </p>
        </motion.div>
      </Container>
    </section>
  )
}
