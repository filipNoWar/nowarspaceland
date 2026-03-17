import { useEffect, useState } from 'react'
import { BioSection } from '@/components/sections/BioSection'
import { FeaturedWritings } from '@/components/sections/FeaturedWritings'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { getAllWritings, getFeaturedWritings, type Writing } from '@/lib/writings'

export default function HomePage() {
  const [featured, setFeatured] = useState<Writing[]>([])

  useEffect(() => {
    getAllWritings().then(all => setFeatured(getFeaturedWritings(all)))
  }, [])

  return (
    <main>
      <BioSection />
      <FeaturedWritings writings={featured} />
      <SiteFooter />
    </main>
  )
}
