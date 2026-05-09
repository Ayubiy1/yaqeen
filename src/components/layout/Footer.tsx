import React from "react";
import {
  Building2,
  ChevronRight,
  Camera,
  Share2,
  Briefcase,
} from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary pt-24 pb-12 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Building2 className="w-8 h-8 text-accent" />
              <span className="text-2xl font-heading font-bold tracking-tight text-white">
                Yaqeen Group
              </span>
            </div>
            <p className="text-white/60 leading-relaxed">
              Leading the industry in multi-story residential and commercial
              construction. Engineered for excellence, built for life.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"
              >
                <Camera className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"
              >
                <Share2 className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"
              >
                <Briefcase className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-heading">Quick Links</h4>
            <ul className="space-y-4 text-white/60">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="hover:text-accent transition-colors"
                >
                  Featured Projects
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-accent transition-colors"
                >
                  Expertise & Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Health & Safety
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-heading">
              Our Services
            </h4>
            <ul className="space-y-4 text-white/60">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Residential Towers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Commercial Skyscraper
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Urban Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Project Feasibility
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Modern Retrofitting
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-heading">Newsletter</h4>
            <p className="text-white/60 mb-6">
              Stay updated with our latest architectural insights and project
              completions.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Email"
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-accent"
              />
              <button className="bg-accent p-2 rounded-lg hover:bg-accent/80 transition-colors">
                <ChevronRight className="w-6 h-6" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-sm">
            © 2026 Yaqeen Group Constructions Ltd. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-sm text-white/40">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
