export interface Bowl {
  id: string
  name: string
  description: string
  ingredients: string[]
  tags: string[]
  price: number
  image: string
}

export interface Ingredient {
  id: string
  name: string
  origin: string
  benefits: string
  image: string
}
