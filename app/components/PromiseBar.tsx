import { Percent, RotateCcw, Smile } from "lucide-react";

const promises = [
  {
    icon: Percent,
    text: "No Cost EMI Available*",
  },
  {
    icon: RotateCcw,
    text: "Easy Returns*",
  },
  {
    icon: Smile,
    text: "1 million+ happy Customers",
  },
];

const PromiseBar = () => {
  return (
    <div className="border-y border-border py-4 px-4">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-semibold text-sm">OUR PROMISE</span>
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
          {promises.map((promise, index) => (
            <div key={index} className="flex items-center gap-2">
              <promise.icon className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm">{promise.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PromiseBar;
