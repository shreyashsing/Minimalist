import { useEffect } from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ChatWidget } from "@/components/ChatWidget";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Index = () => {
  const observerRef = useScrollAnimation();

  useEffect(() => {
    // Update document title and meta description for SEO
    document.title = "Modern Minimalism - Premium Ecommerce Collection";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Discover our curated collection of premium minimalist products. Modern design meets exceptional quality. Shop watches, bags, notebooks and more.');
    }
  }, []);

  return (
    <main className="min-h-screen">
      <HeroSection />
      <ProductsSection />
      <FeaturesSection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
      <ChatWidget />
    </main>
  );
};

export default Index;