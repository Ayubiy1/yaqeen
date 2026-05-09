import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";
import { PROJECTS } from "../../constants/landing-data";

const ProjectCard = ({ project }: { project: (typeof PROJECTS)[0] }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="group relative overflow-hidden rounded-2xl bg-primary aspect-[4/5]"
    >
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
      <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform">
        <div className="bg-accent text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full w-fit mb-4">
          {project.category}
        </div>
        <h4 className="text-2xl font-bold font-heading text-white mb-2">
          {project.title}
        </h4>
        <div className="flex items-center gap-2 text-white/70 mb-4">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{project.location}</span>
        </div>
        <p className="text-white/60 text-sm mb-6 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
          {project.description}
        </p>
        <button className="flex items-center gap-2 text-accent font-bold text-sm uppercase tracking-wider group/btn">
          View Project Details{" "}
          <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
};

export const Projects = () => {
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", "Residential", "Commercial", "Mixed-Use"];

  const filteredProjects =
    activeTab === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeTab);

  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-accent uppercase tracking-[0.3em] mb-4">
              Portfolio
            </h2>
            <h3 className="text-4xl md:text-5xl font-heading font-bold">
              Reshaping SkyLines, One Storey at a Time.
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium transition-all",
                  activeTab === tab
                    ? "bg-primary text-white"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80",
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
