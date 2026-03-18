import { BookingData } from "../BookingModal";
import { Button } from "@/components/ui/button";

interface StepProps {
  data: BookingData;
  setData: React.Dispatch<React.SetStateAction<BookingData>>;
  onNext: () => void;
  onBack: () => void;
}

// Mock next 5 days
const getNextDays = () => {
  const days = [];
  const today = new Date();
  for (let i = 0; i < 5; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i + 1); // Start from tomorrow
    if (d.getDay() !== 0) { // Skip Sundays
      days.push({
        id: d.toISOString().split('T')[0],
        dayStr: d.toLocaleDateString('en-US', { weekday: 'short' }),
        dateStr: d.getDate().toString()
      });
    }
  }
  return days;
};

const DATES = getNextDays();
const TIMES = ["09:00 AM", "10:30 AM", "12:00 PM", "02:30 PM", "04:00 PM", "05:15 PM"];

export function Step3DateTime({ data, setData, onNext, onBack }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="font-bebas text-3xl text-wolf-gold tracking-widest mb-2">Date & Time</h3>
        <p className="font-sans text-wolf-cream/60">When should we expect you?</p>
      </div>

      <div>
        <h4 className="font-sans text-sm tracking-widest uppercase text-wolf-cream/50 mb-4">1. Select Date</h4>
        <div className="flex gap-2 overflow-x-auto pb-4 custom-scrollbar snap-x">
          {DATES.map((d) => (
            <button
              key={d.id}
              onClick={() => setData({ ...data, date: d.id, time: null })} // Reset time when date changes
              className={`shrink-0 w-20 p-4 rounded-sm border transition-all duration-200 snap-center flex flex-col items-center justify-center ${
                data.date === d.id 
                  ? "bg-wolf-gold border-wolf-gold text-wolf-black" 
                  : "bg-wolf-black border-wolf-gray hover:border-wolf-cream/30 text-wolf-cream/80"
              }`}
            >
              <span className="font-sans text-sm font-semibold uppercase">{d.dayStr}</span>
              <span className="font-bebas text-3xl">{d.dateStr}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={`transition-opacity duration-300 ${data.date ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
        <h4 className="font-sans text-sm tracking-widest uppercase text-wolf-cream/50 mb-4">2. Select Time</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {TIMES.map((t) => (
            <button
              key={t}
              onClick={() => setData({ ...data, time: t })}
              className={`py-3 rounded-sm border font-bebas text-xl tracking-wider transition-all duration-200 ${
                data.time === t 
                  ? "bg-wolf-gold/10 border-wolf-gold text-wolf-gold" 
                  : "bg-wolf-black border-wolf-gray hover:border-wolf-cream/30 text-wolf-cream/80"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-6 flex justify-between gap-4">
        <Button variant="outline" onClick={onBack} className="w-full sm:w-auto">
          Back
        </Button>
        <Button 
          variant="primary" 
          onClick={onNext} 
          disabled={!data.date || !data.time}
          className="w-full sm:w-auto"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
