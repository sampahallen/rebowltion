import type { Bowl, Ingredient } from './types'

export const MOCK_BOWLS: Bowl[] = [
  {
    id: '1',
    name: 'The Accra Sunrise',
    description: 'A tropical explosion to start your day.',
    ingredients: ['Papaya', 'Pineapple', 'Mango', 'Coconut', 'Granola'],
    tags: ['Vegan', 'Gluten-Free'],
    price: 45,
    image:
      'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&q=80',
  },
  {
    id: '2',
    name: 'Plantain Power Bowl',
    description: 'West African comfort meets modern nutrition.',
    ingredients: [
      'Grilled Plantain',
      'Cocoa Nibs',
      'Banana',
      'Peanut Butter',
      'Chia',
    ],
    tags: ['High Protein', 'Dairy-Free'],
    price: 50,
    image:
      'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=800&q=80',
  },
  {
    id: '3',
    name: 'Coco-Loco',
    description: 'Pure coconut indulgence.',
    ingredients: ['Fresh Coconut', 'Pineapple', 'Mango', 'Lime', 'Mint'],
    tags: ['Raw', 'Vegan'],
    price: 48,
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
  },
  {
    id: '4',
    name: 'Cocoa Dream',
    description: 'For the chocolate lovers who care.',
    ingredients: ['Cocoa', 'Banana', 'Dates', 'Almond Butter', 'Coconut Flakes'],
    tags: ['High Protein', 'No Added Sugar'],
    price: 52,
    image:
      'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=80',
  },
]

export const MOCK_INGREDIENTS: Ingredient[] = [
  {
    id: '1',
    name: 'Fresh Papaya',
    origin: 'Coastal Ghana',
    benefits: 'Rich in vitamins A & C, aids digestion',
    image:
      'https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=800&q=80',
  },
  {
    id: '2',
    name: 'Pineapple',
    origin: 'Eastern Region',
    benefits: 'Bromelain for digestion, vitamin C boost',
    image:
      'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=800&q=80',
  },
  {
    id: '3',
    name: 'Plantains',
    origin: 'Ashanti Region',
    benefits: 'Complex carbs, potassium-rich',
    image:
      'https://images.unsplash.com/photo-1603052875302-d376b7c0638a?w=800&q=80',
  },
  {
    id: '4',
    name: 'Cocoa',
    origin: 'Western Region',
    benefits: 'Antioxidants, natural energy',
    image:
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80',
  },
]

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80'
