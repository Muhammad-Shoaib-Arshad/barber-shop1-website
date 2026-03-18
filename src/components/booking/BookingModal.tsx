"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Scissors, User, CalendarDays, CheckCircle, X } from "lucide-react";

// Step Components
import { Step1Service } from "./steps/Step1Service";
import { Step2Barber } from "./steps/Step2Barber";
import { Step3DateTime } from "./steps/Step3DateTime";
import { Step4Details } from "./steps/Step4Details";
import { Step5Success } from "./steps/Step5Success";

export type BookingData = {
  service: string | null;
  barber: string | null;
  date: string | null;
  time: string | null;
  name: string;
  email: string;
  phone: string;
};

export function BookingModal() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  
  const isOpen = searchParams.has("booking");
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [data, setData] = useState<BookingData>({
    service: null,
    barber: null,
    date: null,
    time: null,
    name: "",
    email: "",
    phone: "",
  });

  // Reset state when modal is closed
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setCurrentStep(1);
        setIsSubmitting(false);
        setData({
          service: null,
          barber: null,
          date: null,
          time: null,
          name: "",
          email: "",
          phone: "",
        });
      }, 300); // Wait for exit animation
    }
  }, [isOpen]);

  const closeModal = () => {
    const params = new URLSearchParams(searchParams);
    params.delete("booking");
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const submitBooking = async () => {
    setIsSubmitting(true);
    // Simulate API call for SMS/Email
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setCurrentStep(5); // Success step
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="absolute inset-0 bg-wolf-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-wolf-bg border border-wolf-gray rounded-sm overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-wolf-gray bg-wolf-black/50">
              <h2 className="font-playfair text-3xl text-wolf-cream font-bold">
                {currentStep === 5 ? "CONFIRMED" : "BOOK APPOINTMENT"}
              </h2>
              <button 
                onClick={closeModal}
                className="text-wolf-cream/50 hover:text-wolf-gold transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Progress Bar (Hide on success) */}
            {currentStep < 5 && (
              <div className="bg-wolf-gray/30 px-6 py-4 flex justify-between relative">
                <div className="absolute top-1/2 left-10 right-10 h-[1px] bg-wolf-gray -z-10 -translate-y-1/2" />
                
                {[
                  { icon: Scissors, idx: 1 },
                  { icon: User, idx: 2 },
                  { icon: CalendarDays, idx: 3 },
                  { icon: CheckCircle, idx: 4 }
                ].map((step) => (
                  <div 
                    key={step.idx}
                    className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors duration-300 ${
                      currentStep >= step.idx 
                        ? "bg-wolf-gold border-wolf-gold text-wolf-black" 
                        : "bg-wolf-bg border-wolf-gray text-wolf-gray"
                    }`}
                  >
                    <step.icon size={14} />
                  </div>
                ))}
              </div>
            )}

            {/* Main Content Area */}
            <div className="p-6 md:p-8 overflow-y-auto flex-1 custom-scrollbar">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  {currentStep === 1 && (
                    <Step1Service data={data} setData={setData} onNext={() => setCurrentStep(2)} />
                  )}
                  {currentStep === 2 && (
                    <Step2Barber data={data} setData={setData} onNext={() => setCurrentStep(3)} onBack={() => setCurrentStep(1)} />
                  )}
                  {currentStep === 3 && (
                    <Step3DateTime data={data} setData={setData} onNext={() => setCurrentStep(4)} onBack={() => setCurrentStep(2)} />
                  )}
                  {currentStep === 4 && (
                    <Step4Details 
                      data={data} 
                      setData={setData} 
                      onSubmit={submitBooking} 
                      onBack={() => setCurrentStep(3)} 
                      isSubmitting={isSubmitting} 
                    />
                  )}
                  {currentStep === 5 && (
                    <Step5Success data={data} onClose={closeModal} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
