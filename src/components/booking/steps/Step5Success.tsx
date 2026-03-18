import { BookingData } from "../BookingModal";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Ticket } from "lucide-react";
import { motion } from "framer-motion";

interface StepProps {
  data: BookingData;
  onClose: () => void;
}

export function Step5Success({ data, onClose }: StepProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-8">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
      >
        <CheckCircle2 size={80} className="text-wolf-gold mb-6" />
      </motion.div>
      
      <h3 className="font-playfair text-4xl text-wolf-cream font-bold mb-4">You&apos;re locked in.</h3>
      <p className="font-sans text-wolf-cream/70 max-w-sm mb-8">
        Thanks {data.name.split(' ')[0]}. Your appointment has been successfully requested. We&apos;ve sent a confirmation to <span className="text-wolf-gold">{data.email}</span>.
      </p>

      <div className="w-full max-w-xs bg-wolf-black border border-wolf-gray rounded-lg p-6 mb-8 text-left relative overflow-hidden">
        <div className="absolute -right-4 -top-4 text-wolf-gray/20">
          <Ticket size={100} />
        </div>
        <p className="font-sans text-sm text-wolf-cream/50 uppercase tracking-widest mb-1">Time</p>
        <p className="font-bebas text-2xl text-wolf-cream tracking-wider mb-4">{data.time}</p>
        
        <p className="font-sans text-sm text-wolf-cream/50 uppercase tracking-widest mb-1">Date</p>
        <p className="font-bebas text-2xl text-wolf-cream tracking-wider mb-4">{data.date}</p>
        
        <p className="font-sans text-sm text-wolf-cream/50 uppercase tracking-widest mb-1">Location</p>
        <p className="font-bebas text-xl text-wolf-gold tracking-wider">Mr Wolf, Newtown</p>
      </div>

      <Button variant="primary" onClick={onClose} size="lg" className="w-full sm:w-auto px-12">
        Done
      </Button>
    </div>
  );
}
