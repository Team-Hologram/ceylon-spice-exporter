"use client";

import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { ArrowRight } from "lucide-react";

const featuredProducts = [
  {
    id: "ceylon-cinnamon",
    name: "Ceylon Cinnamon",
    grade: "Alba Premium",
    description: "The world's finest cinnamon with delicate sweetness and complex aroma profile.",
    image: "/products/q.jpg"
  },
  {
    id: "vanilla",
    name: "Vanilla Beans",
    grade: "Gourmet Grade A",
    description: "Hand-selected vanilla beans with exceptional moisture content and flavor.",
    image: "/products/beans.jpg"
  },
  {
    id: "nutmeg",
    name: "Whole Nutmeg",
    grade: "Premium Select",
    description: "Aromatic whole nutmeg with high essential oil content and intense fragrance.",
    image: "/products/nut.jpg"
  }
];

export function FeaturedProducts() {
  return (
    <section className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <SectionHeader
            subtitle="Featured Selection"
            title="Our Signature Exports"
            description="Discover the premium spices and oils that have made us the trusted choice for global partners."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {featuredProducts.map((product, index) => (
            <ScrollReveal key={product.id} delay={index * 100}>
              <Card className="group hover:shadow-xl transition-all duration-300 border-none overflow-hidden">
                <CardHeader className="p-0">
                  <div className="overflow-hidden">
                    <img src={product.image} className="w-full aspect-video object-cover" alt="" />
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <CardTitle className="text-xl">{product.name}</CardTitle>
                    <Badge variant="secondary" className="shrink-0">
                      {product.grade}
                    </Badge>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {product.description}
                  </p>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button variant="ghost" className="group/btn w-full justify-between" asChild>
                    <Link href="/products">
                      View Details
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={300}>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link href="/products">
                View All Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}