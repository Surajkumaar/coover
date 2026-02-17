interface Sport {
  name: string;
  image: string;
  bgColor?: string;
}

const sports: Sport[] = [
  {
    name: "Running",
    image: "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=200&q=80",
    bgColor: "bg-green-100",
  },
  {
    name: "Swimming",
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=200&q=80",
    bgColor: "bg-blue-100",
  },
  {
    name: "Football",
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=200&q=80",
    bgColor: "bg-green-100",
  },
  {
    name: "Badminton",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=200&q=80",
    bgColor: "bg-cyan-100",
  },
  {
    name: "Skating",
    image: "https://images.unsplash.com/photo-1593634804469-63c8537bc6e1?w=200&q=80",
    bgColor: "bg-teal-100",
  },
  {
    name: "Cricket",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=200&q=80",
    bgColor: "bg-orange-100",
  },
  {
    name: "Skiing",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=200&q=80",
    bgColor: "bg-blue-100",
  },
  {
    name: "All Sports",
    image: "https://images.unsplash.com/photo-1461896836934- voices?w=200&q=80",
    bgColor: "bg-purple-100",
  },
];

const SportsCircles = () => {
  return (
    <section className="py-6 px-4">
      <h2 className="text-lg md:text-xl font-bold text-primary mb-4">
        Explore by Sports
      </h2>
      <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-2">
        {sports.map((sport, index) => (
          <a
            key={index}
            href="#"
            className="flex-shrink-0 flex flex-col items-center group"
          >
            <div
              className={`w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden ${sport.bgColor} p-1`}
            >
              <img
                src={sport.image}
                alt={sport.name}
                className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <span className="text-xs font-medium mt-2 text-center">
              {sport.name}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
};

export default SportsCircles;
