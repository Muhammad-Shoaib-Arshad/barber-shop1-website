import { BookingData } from "../BookingModal";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface StepProps {
  data: BookingData;
  setData: React.Dispatch<React.SetStateAction<BookingData>>;
  onSubmit: () => Promise<void>;
  onBack: () => void;
  isSubmitting: boolean;
}

export function Step4Details({ data, setData, onSubmit, onBack, isSubmitting }: StepProps) {
  
  const isValid = data.name.trim().length > 2 && 
                  data.phone.trim().length > 8 && 
                  data.email.includes("@");

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="font-bebas text-3xl text-wolf-gold tracking-widest mb-2">Final Details</h3>
        <p className="font-sans text-wolf-cream/60">Who are you, and how can we reach you?</p>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col gap-2">
          <label className="font-bebas text-xl text-wolf-cream tracking-wider">Full Name</label>
          <input 
            type="text" 
            value={data.name}
            onChange={(e) => setData({...data, name: e.target.value})}
            className="bg-wolf-black border border-wolf-gray p-4 text-wolf-cream focus:outline-none focus:border-wolf-gold rounded-sm transition-colors" 
            placeholder="John Wick" 
            disabled={isSubmitting}
          />
        </div>
        
        <div className="flex flex-col gap-2">
          <label className="font-bebas text-xl text-wolf-cream tracking-wider">Mobile Number</label>
          <input 
            type="tel" 
            value={data.phone}
            onChange={(e) => setData({...data, phone: e.target.value})}
            className="bg-wolf-black border border-wolf-gray p-4 text-wolf-cream focus:outline-none focus:border-wolf-gold rounded-sm transition-colors" 
            placeholder="0400 000 000" 
            disabled={isSubmitting}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-bebas text-xl text-wolf-cream tracking-wider">Email Address</label>
          <input 
            type="email" 
            value={data.email}
            onChange={(e) => setData({...data, email: e.target.value})}
            className="bg-wolf-black border border-wolf-gray p-4 text-wolf-cream focus:outline-none focus:border-wolf-gold rounded-sm transition-colors" 
            placeholder="jwick@continental.com" 
            disabled={isSubmitting}
          />
        </div>
      </div>

      {/* Summary Box */}
      <div className="mt-8 bg-wolf-gold/5 border border-wolf-gold/20 p-4 rounded-sm flex justify-between items-center text-sm font-sans">
        <div className="text-wolf-cream/80">
          <span className="block capitalize text-wolf-gold mb-1">Appointment Summary</span>
          {data.time} on {data.date}
        </div>
        <div className="text-right text-wolf-cream/80">
          <span className="block text-wolf-cream font-bold">Total (Est)</span>
          Pay in-store
        </div>
      </div>

      <div className="pt-6 flex justify-between gap-4">
        <Button variant="outline" onClick={onBack} disabled={isSubmitting} className="w-full sm:w-auto">
          Back
        </Button>
        <Button 
          variant="primary" 
          onClick={onSubmit} 
          disabled={!isValid || isSubmitting}
          className="w-full sm:w-auto min-w-[160px]"
        >
          {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : "Confirm Booking"}
        </Button>
      </div>
    </div>
  );
}
