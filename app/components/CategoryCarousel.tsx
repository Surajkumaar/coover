import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

interface Category {
  name: string;
  image: string;
}

interface CategoryCarouselProps {
  categories: Category[];
}

const CategoryCarousel = ({ categories }: CategoryCarouselProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative py-4">
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-background shadow-md rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide px-10"
      >
        {categories.map((category, index) => (
          <a
            key={index}
            href="#"
            className="flex-shrink-0 flex flex-col items-center group"
          >
            <div className="w-28 h-28 rounded-lg overflow-hidden bg-secondary mb-2 group-hover:shadow-lg transition-shadow">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <span className="text-xs font-medium text-center">{category.name}</span>
          </a>
        ))}
      </div>

      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-background shadow-md rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default CategoryCarousel;
