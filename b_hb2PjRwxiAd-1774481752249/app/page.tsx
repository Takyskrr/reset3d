import HeroSection from "@/components/hero-section"
import ProblemSection from "@/components/problem-section"
import AboutSection from "@/components/about-section"
import MethodSection from "@/components/method-section"
import TestimonialsSection from "@/components/testimonials-section"
import DifferentialsSection from "@/components/differentials-section"
import IncludesSection from "@/components/includes-section"
import StepsSection from "@/components/steps-section"
import TargetSection from "@/components/target-section"
import BonusSection from "@/components/bonus-section"
import PricingSection from "@/components/pricing-section"
import AuthorSection from "@/components/author-section"
import GuaranteeSection from "@/components/guarantee-section"
import FaqSection from "@/components/faq-section"
import FooterSection from "@/components/footer-section"
import StickyCTA from "@/components/sticky-cta"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <ProblemSection />
      <AboutSection />
      <MethodSection />
      <TestimonialsSection />
      <DifferentialsSection />
      <IncludesSection />
      <StepsSection />
      <TargetSection />
      <BonusSection />
      <PricingSection />
      <AuthorSection />
      <GuaranteeSection />
      <FaqSection />
      <FooterSection />
      <StickyCTA />
    </main>
  )
}
