import { Shield, Truck, RefreshCw, Award } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Premium Quality",
    description: "Every product is crafted with meticulous attention to detail and premium materials."
  },
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Complimentary worldwide shipping on all orders over $100. Fast and secure delivery."
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    description: "30-day hassle-free returns. Not satisfied? We'll make it right, guaranteed."
  },
  {
    icon: Award,
    title: "Lifetime Support",
    description: "Our commitment doesn't end at purchase. Lifetime customer support for all products."
  }
];

export const FeaturesSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">
            WHY CHOOSE US
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We don't just sell products, we deliver experiences that exceed expectations
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className={`text-center scroll-slide-up`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary text-primary-foreground rounded-full mb-6">
                <feature.icon className="h-8 w-8" />
              </div>
              
              <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};