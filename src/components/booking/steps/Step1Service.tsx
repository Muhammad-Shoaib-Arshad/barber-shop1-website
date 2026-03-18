import { BookingData } from "../BookingModal";
import { Button } from "@/components/ui/button";

interface StepProps {
  data: BookingData;
  setData: React.Dispatch<React.SetStateAction<BookingData>>;
  onNext: () => void;
}

const categories = [
  {
    name: "Haircuts & Styling",
    items: [
      { id: "classic", name: "The Wolf Classic", price: "$55", time: "45 Min" },
      { id: "fade", name: "Skin Fade", price: "$60", time: "45 Min" },
      { id: "scissor", name: "Scissor Cut", price: "$65", time: "45 Min" },
      { id: "buzz", name: "Buzz Cut", price: "$30", time: "30 Min" },
    ]
  },
  {
    name: "Beards & Shaves",
    items: [
      { id: "alpha_beard", name: "The Alpha Beard", price: "$40", time: "30 Min" },
      { id: "beard_trim", name: "Beard Trim", price: "$25", time: "15 Min" },
      { id: "wet_shave", name: "Traditional Wet Shave", price: "$50", time: "45 Min" },
    ]
  },
  {
    name: "The Rituals (Combos)",
    items: [
      { id: "ritual", name: "The Full Ritual", price: "$90", time: "75 Min" },
      { id: "fade_beard", name: "Fade & Beard", price: "$95", time: "75 Min" },
    ]
  }
];

export function Step1Service({ data, setData, onNext }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="font-bebas text-3xl text-wolf-gold tracking-widest mb-2">Select Service</h3>
        <p className="font-sans text-wolf-cream/60">Choose your premium grooming experience.</p>
      </div>

      <div className="space-y-8">
        {categories.map((category) => (
          <div key={category.name} className="space-y-4">
            <h4 className="font-bebas text-2xl text-wolf-gray border-b border-wolf-gray/50 pb-2">{category.name}</h4>
            <div className="grid grid-cols-1 gap-4">
              {category.items.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setData({ ...data, service: service.id })}
                  className={`flex justify-between items-center p-4 rounded-sm border transition-all duration-200 text-left ${
                    data.service === service.id 
                      ? "bg-wolf-gold/10 border-wolf-gold text-wolf-cream" 
                      : "bg-wolf-black border-wolf-gray hover:border-wolf-cream/30 text-wolf-cream/80"
                  }`}
                >
                  <div>
                    <p className="font-bebas text-2xl tracking-wider">{service.name}</p>
                    <p className="font-sans text-sm opacity-70">{service.time}</p>
                  </div>
                  <span className="font-playfair text-xl text-wolf-gold font-bold">{service.price}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-6 flex justify-end">
        <Button 
          variant="primary" 
          onClick={onNext} 
          disabled={!data.service}
          className="w-full sm:w-auto"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
