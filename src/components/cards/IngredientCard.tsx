import type { Ingredient } from '../../types'

interface IngredientCardProps {
  ingredient: Ingredient
}

export function IngredientCard({ ingredient }: IngredientCardProps) {
  return (
    <article>
      <img
        src={ingredient.image}
        alt={ingredient.name}
        className="aspect-square w-full rounded-md object-cover"
      />
      <div className="mt-md">
        <h3 className="font-serif text-[24px] leading-[30px] text-primary">
          {ingredient.name}
        </h3>
        <p className="mt-xs text-label-sm uppercase tracking-wider text-secondary">
          {ingredient.origin}
        </p>
        <p className="mt-sm text-label-sm text-primary/75">
          {ingredient.benefits}
        </p>
      </div>
    </article>
  )
}
