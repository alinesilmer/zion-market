import { Navbar } from "@/src/components/UI/Navbar/Navbar"
import { Footer } from "@/src/components/UI/Footer/Footer"
import { HeroSection } from "@/src/components/molecules/HeroSection/HeroSection"
import { FeaturedProducts } from "@/src/components/molecules/FeaturedProducts/FeaturedProducts"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FeaturedProducts />
      <Footer />
    </main>
  )
}
