import DealCard from "./DealCard";

const deals = [
  {
    title: "Camping Essentials",
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&q=80",
    startingPrice: 299,
    bgImage: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=600&q=60",
  },
  {
    title: "Trekking & Hiking Shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    startingPrice: 1299,
    bgImage: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&q=60",
  },
  {
    title: "Fitness T-shirt",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80",
    startingPrice: 199,
    bgImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=60",
  },
  {
    title: "Football Shoes",
    image: "https://images.unsplash.com/photo-1511886929837-354d827aae26?w=400&q=80",
    startingPrice: 999,
    bgImage: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=600&q=60",
  },
];

const DealsSection = () => {
  return (
    <section className="py-6 px-4">
      <h2 className="text-lg md:text-xl font-bold mb-4">
        STEAL DEALS! TOO GOOD TO MISS.
      </h2>
      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {deals.map((deal, index) => (
          <DealCard key={index} {...deal} />
        ))}
      </div>
    </section>
  );
};

export default DealsSection;
