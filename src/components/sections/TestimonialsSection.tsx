import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    location: "New York, NY",
    rating: 5,
    text: "The quality of these products is absolutely outstanding. I've never experienced such attention to detail in minimalist design."
  },
  {
    name: "Michael Chen",
    location: "San Francisco, CA",
    rating: 5,
    text: "Perfect blend of form and function. These products have transformed my daily routine with their elegant simplicity."
  },
  {
    name: "Emma Rodriguez",
    location: "Miami, FL",
    rating: 5,
    text: "Incredible craftsmanship and timeless design. Worth every penny for the premium quality and aesthetic appeal."
  },
  {
    name: "David Thompson",
    location: "Seattle, WA",
    rating: 5,
    text: "The minimalist approach is executed flawlessly. Each piece feels like it was made specifically for me."
  },
  {
    name: "Lisa Park",
    location: "Los Angeles, CA",
    rating: 5,
    text: "Exceptional service and products that exceed expectations. The attention to detail is remarkable."
  },
  {
    name: "James Wilson",
    location: "Chicago, IL",
    rating: 5,
    text: "These products have become the foundation of my minimalist lifestyle. Quality that speaks for itself."
  }
];

export const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-secondary overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust our products
          </p>
        </div>

        {/* Infinite Marquee Container */}
        <div className="relative">
          <div className="flex animate-marquee space-x-6">
            {/* First set of testimonials */}
            {testimonials.map((testimonial, index) => (
              <Card
                key={`first-${index}`}
                className="flex-shrink-0 w-80 hover:scale-105 transition-transform duration-300 cursor-pointer group"
              >
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic group-hover:text-foreground transition-colors">
                    "{testimonial.text}"
                  </p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
            {/* Duplicate set for seamless loop */}
            {testimonials.map((testimonial, index) => (
              <Card
                key={`second-${index}`}
                className="flex-shrink-0 w-80 hover:scale-105 transition-transform duration-300 cursor-pointer group"
              >
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic group-hover:text-foreground transition-colors">
                    "{testimonial.text}"
                  </p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
