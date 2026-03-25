import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Industrial electrical panel room" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="gradient-overlay absolute inset-0" />
        <div className="absolute inset-0 bg-background/40" />
      </div>

      {/* Electric line effects */}
      <div className="absolute top-1/4 left-0 right-0 electric-line animate-electric-pulse" />
      <div className="absolute top-3/4 left-0 right-0 electric-line animate-electric-pulse" style={{ animationDelay: "1s" }} />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <Zap className="h-5 w-5 text-accent" />
            <span className="font-subheading text-accent text-lg tracking-widest uppercase font-semibold">
              Class 1 Electrical Contractor
            </span>
            <Zap className="h-5 w-5 text-accent" />
          </div>

          <h1 className="section-heading text-4xl md:text-5xl lg:text-7xl mb-4 glow-text text-foreground">
            SPB <span className="text-primary">Electrical</span> &{" "}
            <span className="text-accent">Mechanical</span> Works
          </h1>

          <p className="font-subheading text-xl md:text-2xl text-muted-foreground mb-3 tracking-wide">
            Professional Electrical Panel Testing, Commissioning & Industrial Electrical Solutions
          </p>

          <p className="font-subheading text-lg text-primary font-semibold tracking-widest uppercase mb-4">
            Where Safety Meets Efficiency — Illuminating Your World
          </p>

          <div className="flex items-center justify-center gap-3 mb-8 font-subheading text-muted-foreground">
            <span className="border border-primary/30 rounded px-3 py-1 text-sm">3+ Years Experience</span>
            <span className="border border-accent/30 rounded px-3 py-1 text-sm">Authorized up to 33KV</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl" asChild>
              <a href="#contact">Contact Us</a>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="#projects">View Our Projects</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
