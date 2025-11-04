"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-700 to-primary-500">
        <div className="absolute inset-0 bg-[url('/imgs/4.jpg')] opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-5xl mx-auto space-y-8 animate-fade-in-up">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">Premium Ceylon Quality Since 1995</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            The True Essence of Ceylon:
            <span className="block text-accent mt-2">
              Ethically Sourced Spices and Oils
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto font-light">
            From our certified organic farms to your global markets. 
            Experience purity, sustainability, and complete transparency.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button asChild size="lg" className="bg-white text-black hover:bg-gray-100 min-w-[200px]">
              <Link href="/products">
                Explore Our Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black min-w-[200px]">
              <Link href="/about">
                Our Story
              </Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-8 pt-12 max-w-3xl mx-auto">
            <div className="space-y-2">
              <p className="text-4xl font-bold text-accent">28+</p>
              <p className="text-sm text-gray-300">Years of Excellence</p>
            </div>
            <div className="space-y-2 border-x border-white/20">
              <p className="text-4xl font-bold text-accent">50+</p>
              <p className="text-sm text-gray-300">Countries Served</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-bold text-accent">100%</p>
              <p className="text-sm text-gray-300">Organic Certified</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2" />
        </div>
      </div>
    </section>
  );
}