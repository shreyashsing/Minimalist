import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const AboutSection = () => {
  return (
    <section className="py-24 bg-subtle-gradient">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="scroll-fade-in">
            <h2 className="text-5xl font-bold mb-8 leading-tight">
              CRAFTED FOR
              <span className="block">PERFECTION</span>
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Born from a passion for minimalist design and exceptional quality, 
              our brand represents the intersection of form and function.
            </p>
            
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Every piece in our collection is thoughtfully designed, meticulously 
              crafted, and rigorously tested to ensure it meets our uncompromising 
              standards. We believe in creating products that don't just look beautiful, 
              but also enhance your daily life.
            </p>
            
            <Button size="lg" variant="hero" className="group">
              Our Story
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
          
          <div className="scroll-fade-in" style={{ animationDelay: '300ms' }}>
            <div className="relative">
              <div className="bg-muted rounded-2xl p-12 h-96 flex items-center justify-center">
                <div className="text-center max-w-sm">
                  {/* Premium quality indicator */}
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-full mx-auto mb-6 flex items-center justify-center shadow-elegant">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                      <div className="w-6 h-6 bg-primary rounded-full"></div>
                    </div>
                  </div>
                  
                  <h3 className="text-3xl font-bold mb-4 text-foreground">Premium Quality</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                    Every product embodies our commitment to exceptional craftsmanship and timeless design
                  </p>
                  
                  {/* Quality indicators */}
                  <div className="flex justify-center gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-muted-foreground">Handcrafted</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-muted-foreground">Sustainable</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Enhanced decorative elements */}
              <div className="absolute -top-6 -right-6 w-12 h-12 border border-muted-foreground/20 rotate-45 bg-background/80 backdrop-blur-sm"></div>
              <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-primary rounded-full opacity-60 shadow-elegant"></div>
              <div className="absolute top-8 -left-2 w-4 h-4 border border-muted-foreground/20 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};