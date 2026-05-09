import React from "react";
import { motion } from "framer-motion";
import { Button } from "@blinkdotnew/ui";

export const CTA = () => {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/10 -skew-x-12 transform translate-x-1/2" />
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
        >
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-8">
            Ready to Build Your <span className="text-accent">Legacy</span>{" "}
            Tower?
          </h2>
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
            Contact our engineering team today for a comprehensive consultation
            and feasibility study for your next multi-story project.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white px-10 h-16 text-lg"
            >
              Get Started Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 text-white hover:bg-white hover:text-primary px-10 h-16 text-lg"
            >
              Schedule a Meeting
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
