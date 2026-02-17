import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Slide {
  title: string;
  subtitle: string;
  cta: string;
  bgImage: string;
}

const slides: Slide[] = [
  {
    title: "Decathlon Travel Store",
    subtitle: "Get Everything You Need\nTo Go Further With",
    cta: "Shop Now",
    bgImage: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=1920&q=80",
  },
  {
    title: "Winter Collection",
    subtitle: "Stay Warm & Active\nThis Winter Season",
    cta: "Explore Now",
    bgImage: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=1920&q=80",
  },
  {
    title: "Fitness Gear",
    subtitle: "Transform Your Workout\nWith Premium Equipment",
    cta: "Shop Fitness",
    bgImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80",
  },
];

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => setCurrentSlide(index);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);

  return (
    <div className="relative h-[400px] md:h-[500px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.bgImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/50 to-black/30" />
          
          <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
            <p className="text-primary-foreground text-lg md:text-xl mb-2 whitespace-pre-line">
              {slide.subtitle}
            </p>
            <h2 className="text-primary-foreground text-3xl md:text-5xl font-light mb-6">
              {slide.title}
            </h2>
            <button className="bg-background text-foreground px-8 py-3 rounded-full font-semibold hover:bg-secondary transition-colors">
              {slide.cta}
            </button>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 rounded-full flex items-center justify-center hover:bg-background transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 rounded-full flex items-center justify-center hover:bg-background transition-colors"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentSlide ? "bg-primary" : "bg-background/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;
