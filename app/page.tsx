import { HeroSection } from "@/components/hero-section"
import { BenefitsSection } from "@/components/benefits-section"
import { ModulesSection } from "@/components/modules-section"
import { InstructorsSection } from "@/components/instructors-section"
import { RegistrationSection } from "@/components/registration-section"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <BenefitsSection />
      <ModulesSection />
      <InstructorsSection />
      <RegistrationSection />
      <Footer />
    </main>
  )
}
