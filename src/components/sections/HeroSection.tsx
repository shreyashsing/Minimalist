import { Button } from "@/components/ui/button";
import { ArrowRight, ShoppingBag } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/lovable-uploads/f4be222f-05f5-4fe2-b2a8-e40ac153533c.png)' }}
      ></div>
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tight text-white">
            MINIMALIST
          </h1>
          
          <p className="text-xl md:text-2xl mb-12 max-w-2xl mx-auto leading-relaxed text-muted-foreground">
            Discover our curated collection of premium products designed for the modern lifestyle. 
            Pure. Simple. Extraordinary.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              size="lg" 
              variant="hero"
              className="group"
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              Shop Collection
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              variant="outline-hero" 
              size="lg"
            >
              Explore Story
            </Button>
          </div>
        </div>
      </div>
      
      {/* Subtle geometric shapes for visual interest */}
      <div className="absolute top-20 right-20 w-32 h-32 border border-muted-foreground/20 rotate-45 opacity-50"></div>
      <div className="absolute bottom-32 left-16 w-24 h-24 border border-muted-foreground/20 rotate-12 opacity-30"></div>
    </section>
  );
};