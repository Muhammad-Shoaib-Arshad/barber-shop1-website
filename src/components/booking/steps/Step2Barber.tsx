import { BookingData } from "../BookingModal";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface StepProps {
  data: BookingData;
  setData: React.Dispatch<React.SetStateAction<BookingData>>;
  onNext: () => void;
  onBack: () => void;
}

const barbers = [
  { id: "any", name: "Any Available Barber", img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=100&q=80" },
  { id: "marcus", name: "Marcus", role: "Master Barber", img: "https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?auto=format&fit=crop&w=100&q=80" },
  { id: "leo", name: "Leo", role: "Senior Barber", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" },
];

export function Step2Barber({ data, setData, onNext, onBack }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="font-bebas text-3xl text-wolf-gold tracking-widest mb-2">Select Barber</h3>
        <p className="font-sans text-wolf-cream/60">Choose your preferred craftsman.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {barbers.map((barber) => (
          <button
            key={barber.id}
            onClick={() => setData({ ...data, barber: barber.id })}
            className={`flex items-center gap-4 p-4 rounded-sm border transition-all duration-200 text-left ${
              data.barber === barber.id 
                ? "bg-wolf-gold/10 border-wolf-gold text-wolf-cream" 
                : "bg-wolf-black border-wolf-gray hover:border-wolf-cream/30 text-wolf-cream/80"
            }`}
          >
            <div className={`relative w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 ${data.barber === barber.id ? 'border-wolf-gold' : 'border-wolf-gray'}`}>
               <Image src={barber.img} alt={barber.name} fill className="object-cover grayscale" />
            </div>
            <div>
              <p className="font-bebas text-2xl tracking-wider">{barber.name}</p>
              {barber.role && <p className="font-sans text-xs text-wolf-gold uppercase tracking-widest">{barber.role}</p>}
            </div>
          </button>
        ))}
      </div>

      <div className="pt-6 flex justify-between gap-4">
        <Button variant="outline" onClick={onBack} className="w-full sm:w-auto">
          Back
        </Button>
        <Button 
          variant="primary" 
          onClick={onNext} 
          disabled={!data.barber}
          className="w-full sm:w-auto"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
