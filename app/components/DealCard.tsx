import { MoreHorizontal } from "lucide-react";

interface DealCardProps {
  title: string;
  image: string;
  startingPrice: number;
  bgImage?: string;
}

const DealCard = ({ title, image, startingPrice, bgImage }: DealCardProps) => {
  return (
    <div className="flex-shrink-0 w-[280px] h-[380px] rounded-xl overflow-hidden relative group cursor-pointer">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: bgImage
            ? `url(${bgImage})`
            : "linear-gradient(135deg, hsl(220 9% 80%), hsl(220 9% 90%))",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-between p-4">
        <h3 className="text-xl font-bold text-primary-foreground">{title}</h3>

        <div className="flex flex-col items-center">
          {/* Product Image */}
          <div className="w-40 h-40 bg-background rounded-2xl overflow-hidden shadow-lg mb-4">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Price */}
          <div className="text-center text-primary-foreground">
            <p className="text-sm">Starting from</p>
            <p className="text-3xl font-bold">₹{startingPrice.toLocaleString()}</p>
          </div>

          {/* More */}
          <button className="mt-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
            <MoreHorizontal className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DealCard;
