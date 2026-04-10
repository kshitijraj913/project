import { Button } from "@/components/ui/button";
import { FileText, Sparkles, Shield, ArrowRight, Upload, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const features = [
  {
    icon: Upload,
    title: "Upload Anything",
    description: "PDFs, images, scanned notes — drop them in and let AI do the rest.",
  },
  {
    icon: Sparkles,
    title: "AI Summaries",
    description: "Get instant summaries and key points extracted from your documents.",
  },
  {
    icon: Zap,
    title: "OCR Extraction",
    description: "Extract text from images and scanned documents with high accuracy.",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your documents are encrypted and stored securely per user account.",
  },
];

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="container flex items-center justify-between h-16 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <FileText className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground text-lg">DocuScan AI</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={() => navigate("/auth")}>Sign In</Button>
            <Button variant="hero" onClick={() => navigate("/auth")}>
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/90 to-background" />
        </div>
        <div className="container relative z-10 px-4 sm:px-6 pt-20 pb-24 text-center">
          <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm text-primary font-medium">
              <Sparkles className="w-4 h-4" />
              AI-Powered Document Analysis
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-tight">
              Scan, Extract &<br />
              <span className="text-primary">Understand</span> Your Documents
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Upload any document or image. Our AI extracts text, generates summaries, and organizes everything — so you can focus on what matters.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Button variant="hero" size="lg" onClick={() => navigate("/auth")}>
                Start for Free
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => navigate("/auth")}>
                View Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground">Everything You Need</h2>
          <p className="text-muted-foreground mt-2 max-w-md mx-auto">
            A complete toolkit for document analysis, powered by cutting-edge AI.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group rounded-xl border border-border/50 bg-card p-6 transition-all duration-300 hover:shadow-elevated hover:border-primary/30 animate-slide-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:gradient-primary group-hover:text-primary-foreground transition-all duration-300">
                <f.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container px-4 sm:px-6 pb-20">
        <div className="rounded-2xl gradient-dark p-10 sm:p-14 text-center max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-secondary mb-3">
            Ready to Transform Your Workflow?
          </h2>
          <p className="text-secondary/70 mb-6 max-w-md mx-auto">
            Join thousands of students and professionals who save hours with AI-powered document analysis.
          </p>
          <Button
            variant="hero"
            size="lg"
            className="bg-secondary text-accent hover:bg-secondary/90"
            onClick={() => navigate("/auth")}
          >
            Get Started Free
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container px-4 sm:px-6 flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary" />
            <span>DocuScan AI</span>
          </div>
          <p>© 2026 DocuScan AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
