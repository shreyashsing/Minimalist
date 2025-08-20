import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, ShoppingCart } from "lucide-react";
import watchImage from "@/assets/watch.jpg";
import backpackImage from "@/assets/backpack.jpg";
import notebookImage from "@/assets/notebook.jpg";
import penSetImage from "@/assets/pen-set.jpg";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  rating: number;
  originalPrice?: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Minimal Timepiece",
    price: "$299",
    originalPrice: "$399",
    image: watchImage,
    rating: 5,
  },
  {
    id: 2,
    name: "Essential Backpack",
    price: "$149",
    image: backpackImage,
    rating: 5,
  },
  {
    id: 3,
    name: "Premium Notebook",
    price: "$49",
    originalPrice: "$65",
    image: notebookImage,
    rating: 4,
  },
  {
    id: 4,
    name: "Classic Pen Set",
    price: "$89",
    image: penSetImage,
    rating: 5,
  },
];

export const ProductsSection = () => {
  return (
    <section className="py-24 bg-hero-gradient">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 text-accent-foreground">
            FEATURED COLLECTION
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Carefully curated essentials that blend form and function
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <Card 
              key={product.id} 
              className={`card-hover group cursor-pointer scroll-fade-in bg-card-gradient border-0`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardContent className="p-0">
                <div className="aspect-square bg-muted rounded-t-lg mb-4 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-4 w-4 ${
                          i < product.rating 
                            ? 'fill-primary text-primary' 
                            : 'text-muted-foreground'
                        }`} 
                      />
                    ))}
                  </div>
                  
                  <h3 className="font-semibold text-lg mb-3">{product.name}</h3>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold">{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {product.originalPrice}
                        </span>
                      )}
                    </div>
                    
                    <Button 
                      size="sm" 
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ShoppingCart className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button size="lg" variant="outline-hero">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
};