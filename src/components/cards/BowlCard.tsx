import type { Bowl } from '../../types'
import { Button } from '../ui/Button'

interface BowlCardProps {
  bowl: Bowl
}

export function BowlCard({ bowl }: BowlCardProps) {
  return (
    <article className="flex h-[560px] flex-col overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest">
      <img
        src={bowl.image}
        alt={`${bowl.name} bowl`}
        className="h-56 w-full shrink-0 rounded-t-md object-cover"
      />
      <div className="flex flex-1 flex-col gap-md p-lg">
        <div className="flex items-start justify-between gap-md">
          <h3 className="font-serif text-[24px] leading-[30px] text-primary">
            {bowl.name}
          </h3>
          <p className="whitespace-nowrap text-body-md text-secondary">
            GHC {bowl.price}
          </p>
        </div>
        <p className="min-h-[56px] text-body-md text-primary/80">
          {bowl.description}
        </p>
        <div className="flex min-h-[56px] flex-wrap content-start gap-xs">
          {bowl.tags.map((tag) => (
            <span
              key={tag}
              className="rounded bg-accent-teal/20 px-sm py-xs text-label-sm text-primary"
            >
              {tag}
            </span>
          ))}
        </div>
        <Button variant="secondary" className="mt-auto w-full">
          Add to Bowl
        </Button>
      </div>
    </article>
  )
}
