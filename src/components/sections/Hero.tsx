import React from "react";
import { motion } from "framer-motion";
import { HardHat, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@blinkdotnew/ui";

const imagee = new URL("../../assets/Yaqeen-group.png", import.meta.url).href;
const imagee2 = new URL("../../assets/yaqeenbg.png", import.meta.url).href;

export const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={imagee2}
          alt="Modern Multi-Story Construction"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-start"
        >
          <div className="hidden sm:inline-flex items-center gap-2 bg-accent/20 border border-accent/30 rounded-full px-4 py-1 mb-6">
            <HardHat className="w-4 h-4 text-accent" />
            <span className="text-accent text-sm font-bold uppercase tracking-wider">
              Mastering High-Rise Excellence
            </span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-heading font-bold text-white leading-tight mb-6">
            Building the <span className="text-accent">Future</span> of
            Multi-Story Living.
          </h1>
          <p className="mx-auto lg:mx-0 text-xl text-white/80 mb-8 max-w-lg">
            Yaqeen Group specializes in high-precision, multi-story
            construction. We combine innovative architecture with elite
            engineering to create landmarks.
          </p>
          <div className="flex items-center justify-center lg:items-start lg:justify-start flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white px-8 h-14 text-lg"
            >
              Explore Projects <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary px-8 h-14 text-lg"
            >
              Our Expertise
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:block relative"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden border-8 border-white/10 shadow-2xl">
            <img
              src={imagee}
              alt="Construction Detail"
              className="w-full aspect-[3/5] object-cover"
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary/30 rounded-full blur-3xl animate-pulse" />

          {/* <div className="absolute -bottom-5 -right-8 bg-background p-6 rounded-xl shadow-xl border border-border z-20">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-bold font-heading">250+</p>
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">
                  Units Delivered
                </p>
              </div>
            </div>
          </div> */}
        </motion.div>
      </div>
    </section>
  );
};
