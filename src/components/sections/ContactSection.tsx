import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, MapPin, Phone } from "lucide-react";

export const ContactSection = () => {
  return (
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">
            STAY CONNECTED
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Be the first to know about new arrivals, exclusive offers, and design insights
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Newsletter */}
          <div className="scroll-fade-in">
            <h3 className="text-2xl font-semibold mb-6">Newsletter</h3>
            <p className="opacity-90 mb-8">
              Join our community of design enthusiasts and receive curated content 
              straight to your inbox.
            </p>
            
            <div className="flex gap-4">
              <Input 
                placeholder="Enter your email"
                className="bg-primary-foreground text-primary border-0 flex-1"
              />
              <Button 
                variant="secondary"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              >
                Subscribe
              </Button>
            </div>
          </div>
          
          {/* Contact Info */}
          <div className="scroll-fade-in" style={{ animationDelay: '200ms' }}>
            <h3 className="text-2xl font-semibold mb-6">Get in Touch</h3>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-foreground text-primary rounded-full flex items-center justify-center">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Email</p>
                  <p className="opacity-90">hello@minimalism.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-foreground text-primary rounded-full flex items-center justify-center">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="opacity-90">+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-foreground text-primary rounded-full flex items-center justify-center">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">Studio</p>
                  <p className="opacity-90">New York, NY 10001</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};