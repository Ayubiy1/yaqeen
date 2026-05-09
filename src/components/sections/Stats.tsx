import React from "react";
import { motion } from "framer-motion";

export const Stats = () => {
  const stats = [
    { label: "Years Experience", value: "15+" },
    { label: "High-Rise Projects", value: "48" },
    { label: "Happy Families", value: "1.2k" },
    { label: "Expert Engineers", value: "120" },
  ];

  return (
    <section className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <p className="text-4xl md:text-5xl font-heading font-bold text-accent mb-2">
              {stat.value}
            </p>
            <p className="text-sm text-white/60 uppercase tracking-widest font-medium">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
