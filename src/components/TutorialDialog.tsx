import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Upload, Sparkles, FolderOpen, ChevronRight, ChevronLeft } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload Documents",
    description: "Drag & drop or click to upload PDFs and images. We support most common document formats.",
  },
  {
    icon: Sparkles,
    title: "AI Analysis",
    description: "Our AI automatically extracts text using OCR and generates concise summaries and key insights.",
  },
  {
    icon: FolderOpen,
    title: "Organize & Access",
    description: "All your documents are stored securely. Search, filter, and access your analyzed content anytime.",
  },
];

interface TutorialDialogProps {
  open: boolean;
  onClose: () => void;
}

const TutorialDialog = ({ open, onClose }: TutorialDialogProps) => {
  const [step, setStep] = useState(0);

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onClose();
    }
  };

  const current = steps[step];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">Welcome to DocuScan AI</DialogTitle>
          <DialogDescription className="text-center">
            Let's get you started in 3 simple steps
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center py-6 space-y-4">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center animate-pulse-glow">
            <current.icon className="w-8 h-8 text-primary-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">{current.title}</h3>
          <p className="text-center text-muted-foreground text-sm max-w-sm">
            {current.description}
          </p>
          {/* Step indicators */}
          <div className="flex gap-2 pt-2">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === step ? "w-8 bg-primary" : "w-2 bg-border"
                }`}
              />
            ))}
          </div>
        </div>
        <div className="flex justify-between">
          <Button
            variant="ghost"
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </Button>
          <Button variant="hero" onClick={handleNext}>
            {step === steps.length - 1 ? "Get Started" : "Next"}
            {step < steps.length - 1 && <ChevronRight className="w-4 h-4" />}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TutorialDialog;
