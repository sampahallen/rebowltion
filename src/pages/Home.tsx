import { AccraLocator } from '../components/home/AccraLocator'
import { FeaturedBowls } from '../components/home/FeaturedBowls'
import { HeroSection } from '../components/home/HeroSection'
import { IngredientsBand } from '../components/home/IngredientsBand'
import { InstagramFeed } from '../components/home/InstagramFeed'
import { MissionTeaser } from '../components/home/MissionTeaser'
import { ProblemStatement } from '../components/home/ProblemStatement'

export function Home() {
  return (
    <>
      <HeroSection />
      <ProblemStatement />
      <MissionTeaser />
      <FeaturedBowls />
      <IngredientsBand />
      <AccraLocator />
      <InstagramFeed />
    </>
  )
}
