import React from "react";
import { Building2, HardHat, Clock, ShieldCheck } from "lucide-react";

export const PROJECTS = [
  {
    id: 1,
    title: "Vertical Gardens Residency",
    location: "London, UK",
    image:
      "https://images.unsplash.com/photo-1774970735440-5c82addea754?auto=format&fit=crop&q=80&w=1080",
    category: "Residential",
    description:
      "A 12-story luxury residential complex with integrated sky gardens.",
  },
  {
    id: 2,
    title: "Skyline Business Hub",
    location: "New York, USA",
    image:
      "https://images.unsplash.com/photo-1682681857663-7a5cf876ad1a?auto=format&fit=crop&q=80&w=1080",
    category: "Commercial",
    description:
      "State-of-the-art 25-story commercial tower in the heart of the financial district.",
  },
  {
    id: 3,
    title: "Azure Marina Suites",
    location: "Dubai, UAE",
    image:
      "https://images.unsplash.com/photo-1668642538782-9579e75b0f4b?auto=format&fit=crop&q=80&w=1080",
    category: "Mixed-Use",
    description:
      "Multi-level waterfront apartments with premium leisure facilities.",
  },
  {
    id: 4,
    title: "Eco-Horizon Heights",
    location: "Singapore",
    image:
      "https://images.unsplash.com/photo-1712806383411-a4edbec75b17?auto=format&fit=crop&q=80&w=1080",
    category: "Residential",
    description:
      "Sustainable multi-story living with a focus on net-zero carbon footprint.",
  },
];

export const SERVICES = [
  {
    icon: <Building2 className="w-10 h-10" />,
    title: "Multi-Story Construction",
    description:
      "Expertise in building high-rise residential and commercial structures with precision engineering.",
  },
  {
    icon: <HardHat className="w-10 h-10" />,
    title: "Project Management",
    description:
      "End-to-end management ensuring timelines, budgets, and safety standards are meticulously met.",
  },
  {
    icon: <ShieldCheck className="w-10 h-10" />,
    title: "Structural Engineering",
    description:
      "Innovative structural solutions designed for stability, durability, and architectural beauty.",
  },
  {
    icon: <Clock className="w-10 h-10" />,
    title: "Architectural Design",
    description:
      "Bespoke architectural concepts that maximize space and light in multi-level environments.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Robert Anderson",
    role: "CEO, TechPark Properties",
    content:
      "Yaqeen Group transformed our vision of a flagship commercial tower into a breathtaking reality. Their attention to detail in high-rise construction is unmatched.",
    image: "https://i.pravatar.cc/150?u=robert",
  },
  {
    name: "Sarah Jenkins",
    role: "Homeowner, Azure Suites",
    content:
      "Living in a Yaqeen Group multi-story residence is a dream. The structural integrity and soundproofing are exceptional. Truly world-class craftsmanship.",
    image: "https://i.pravatar.cc/150?u=sarah",
  },
];
