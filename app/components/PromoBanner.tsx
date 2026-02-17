interface PromoBannerProps {
  title: string;
  subtitle: string;
  price: number;
  cta: string;
  images: string[];
  bgColor?: string;
}

const PromoBanner = ({
  title,
  subtitle,
  price,
  cta,
  images,
  bgColor = "bg-secondary",
}: PromoBannerProps) => {
  return (
    <section className={`${bgColor} overflow-hidden`}>
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center">
        {/* Images */}
        <div className="flex-1 flex items-end justify-center gap-2 p-4">
          {images.map((img, index) => (
            <div
              key={index}
              className={`${
                index === 0
                  ? "w-1/3 rounded-t-3xl overflow-hidden"
                  : index === 1
                  ? "w-1/3"
                  : "w-1/4 bg-background rounded-2xl p-2"
              }`}
            >
              <img
                src={img}
                alt=""
                className="w-full h-auto object-cover"
              />
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-8 md:p-12 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground mt-2">{subtitle}</p>
          <div className="flex items-baseline gap-2 mt-4 justify-center md:justify-start">
            <span className="text-4xl md:text-5xl font-bold text-sale">
              ₹{price}
            </span>
            <span className="text-lg text-muted-foreground">Onwards</span>
          </div>
          <button className="mt-6 bg-foreground text-background px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity">
            {cta}
          </button>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
