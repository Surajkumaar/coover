import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { ProductCard } from "./ProductCard";

interface Product {
  image: string;
  brand: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: string;
  badge?: "sale" | "online" | "pricedrop";
}

interface ProductSectionProps {
  title: string;
  subtitle?: string;
  products: Product[];
  titleColor?: "primary" | "default";
}

const ProductSection = ({
  title,
  subtitle,
  products,
  titleColor = "default",
}: ProductSectionProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 280;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-6">
      <div className="flex items-center justify-between mb-4 px-4">
        <div>
          {subtitle && (
            <p className="text-primary text-sm font-medium">{subtitle}</p>
          )}
          <h2
            className={`text-lg md:text-xl font-bold ${
              titleColor === "primary" ? "text-primary" : "text-foreground"
            }`}
          >
            {title}
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="w-8 h-8 border border-border rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-8 h-8 border border-border rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide px-4"
      >
        {products.map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </div>
    </section>
  );
};

export default ProductSection;
