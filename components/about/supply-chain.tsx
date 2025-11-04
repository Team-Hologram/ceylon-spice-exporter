"use client";

import { Sprout, Hand, Factory, ShieldCheck, Ship } from "lucide-react";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

const steps = [
  {
    step: 1,
    icon: Sprout,
    title: "Ethical Farming",
    description: "Partner farms practicing sustainable agriculture and fair labor standards"
  },
  {
    step: 2,
    icon: Hand,
    title: "Careful Harvesting",
    description: "Hand-harvested at peak maturity to ensure maximum quality and flavor"
  },
  {
    step: 3,
    icon: Factory,
    title: "Clean Processing",
    description: "State-of-the-art facilities with strict hygiene and quality protocols"
  },
  {
    step: 4,
    icon: ShieldCheck,
    title: "Quality Assurance",
    description: "Rigorous testing and third-party certification for every batch"
  },
  {
    step: 5,
    icon: Ship,
    title: "Secure Export",
    description: "Temperature-controlled logistics ensuring product integrity worldwide"
  }
];

export function SupplyChain() {
  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary" />

      <div className="space-y-12">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isEven = index % 2 === 0;

          return (
            <ScrollReveal key={step.step} delay={index * 100}>
              <div className={`relative flex items-center ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                {/* Content */}
                <div className={`lg:w-5/12 ${isEven ? 'lg:text-right lg:pr-12' : 'lg:text-left lg:pl-12'}`}>
                  <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-12 h-12 bg-primary rounded-full flex items-center justify-center ${isEven ? 'lg:order-2' : ''}`}>
                        <Icon className="w-6 h-6 text-" />
                      </div>
                      <div className={isEven ? 'lg:text-right lg:flex-1' : 'lg:text-left'}>
                        <span className="text-sm font-semibold text-secondary">Step {step.step}</span>
                        <h3 className="text-xl font-bold text-black">{step.title}</h3>
                      </div>
                    </div>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>

                {/* Center Node */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-8 h-8 bg-secondary rounded-full border-4 border-white shadow-lg z-10">

                </div>

                {/* Spacer for opposite side */}
                <div className="hidden lg:block lg:w-5/12" />
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
}