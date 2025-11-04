"use client";

import { ShieldCheck, Leaf, Award, TrendingUp } from "lucide-react";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SectionHeader } from "@/components/shared/section-header";

const features = [
  {
    icon: Leaf,
    title: "Ethical Sourcing",
    description: "Direct partnerships with certified organic farms practicing fair trade and sustainable agriculture."
  },
  {
    icon: ShieldCheck,
    title: "ISO Certified",
    description: "Full ISO 22000 compliance with rigorous quality management systems and third-party audits."
  },
  {
    icon: Award,
    title: "Sustainable Farming",
    description: "Regenerative agricultural practices that protect biodiversity and enrich soil health."
  },
  {
    icon: TrendingUp,
    title: "Supply Chain Tracked",
    description: "Complete traceability from farm to export with blockchain-verified documentation."
  }
];

export function TransparencySection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <SectionHeader
            subtitle="Our Commitment"
            title="Built on Transparency & Quality"
            description="We don't just export spices—we deliver trust, sustainability, and excellence in every shipment."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="text-center space-y-4 p-6 rounded-lg hover:bg-cream transition-colors">
                  <div className="w-16 h-16 mx-auto bg-primary rounded-full flex items-center justify-center">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-black">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}