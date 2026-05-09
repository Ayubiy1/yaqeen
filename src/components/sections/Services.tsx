import React from "react";
import { motion } from "framer-motion";
import { SERVICES } from "../../constants/landing-data";

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-accent uppercase tracking-[0.3em] mb-4">
            Core Competencies
          </h2>
          <h3 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Built for Durability, Designed for Modernity.
          </h3>
          <p className="text-muted-foreground text-lg">
            We provide comprehensive construction solutions tailored
            specifically for multi-story residential and commercial
            developments.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-background p-8 rounded-2xl border border-border hover:border-accent/50 transition-all shadow-sm hover:shadow-xl"
            >
              <div className="text-accent mb-6 bg-accent/5 w-16 h-16 rounded-xl flex items-center justify-center">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold font-heading mb-4">
                {service.title}
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
