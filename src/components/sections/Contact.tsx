import React from "react";
import { MapPin, Phone, Mail, Clock, ChevronRight } from "lucide-react";
import { Button } from "@blinkdotnew/ui";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-sm font-bold text-accent uppercase tracking-[0.3em] mb-4">
            Contact Us
          </h2>
          <h3 className="text-4xl font-heading font-bold mb-8">
            Let's Discuss Your Architectural Ambition.
          </h3>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold mb-1">Our Headquarters</p>
                <p className="text-muted-foreground">
                  888 Skyline Avenue, Suite 100, Financial District, New York,
                  NY 10005
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold mb-1">Phone Inquiry</p>
                <p className="text-muted-foreground">+1 (555) 987-6543</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold mb-1">Email Support</p>
                <p className="text-muted-foreground">projects@Yaqeen Group.com</p>
              </div>
            </div>
          </div>

          <div className="mt-12 p-8 bg-secondary/50 rounded-2xl border border-border">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-accent" /> Working Hours
            </h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <p className="text-muted-foreground">Mon - Fri:</p>
              <p className="font-medium text-right">09:00 AM - 06:00 PM</p>
              <p className="text-muted-foreground">Sat:</p>
              <p className="font-medium text-right">10:00 AM - 02:00 PM</p>
              <p className="text-muted-foreground">Sun:</p>
              <p className="font-medium text-accent text-right italic">
                Site Visits Only
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 rounded-3xl shadow-2xl border border-border">
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-secondary/50 border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-secondary/50 border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent outline-none transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                Project Type
              </label>
              <select className="w-full bg-secondary/50 border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent outline-none transition-all appearance-none">
                <option>Residential Multi-Story</option>
                <option>Commercial Tower</option>
                <option>Mixed-Use Development</option>
                <option>Other / Renovation</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                Message
              </label>
              <textarea
                placeholder="Tell us about your vision..."
                rows={5}
                className="w-full bg-secondary/50 border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent outline-none transition-all resize-none"
              ></textarea>
            </div>
            <Button className="w-full bg-primary hover:bg-primary/90 text-white h-14 text-lg font-bold">
              Send Inquiry <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};
