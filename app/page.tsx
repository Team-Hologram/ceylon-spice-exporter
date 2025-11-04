import { Hero } from "@/components/home/hero";
import { FeaturedProducts } from "@/components/home/featured-products";
import { TransparencySection } from "@/components/home/transparency-section";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Handshake, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <Hero />
      
      {/* Introduction Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-black">
                Why Ceylon Spices Stand Apart
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Sri Lanka&apos;s unique microclimate and rich volcanic soil produce spices with 
                unparalleled purity and potency. Our <strong>Ceylon Cinnamon</strong> contains 
                significantly lower coumarin levels than cassia, making it the healthiest choice 
                for food and wellness applications.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We partner exclusively with certified organic farms, ensuring every product meets 
                the strictest international standards while supporting sustainable livelihoods.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <FeaturedProducts />
      <TransparencySection />

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-900 to-slate-900 text-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <div className="w-20 h-20 mx-auto bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Handshake className="w-10 h-10" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">
                Partner with the Premier Exporter
              </h2>
              <p className="text-xl text-gray-100 leading-relaxed">
                Join leading global brands who trust us for consistent quality, 
                ethical practices, and reliable supply chains. Let&apos;s build a sustainable 
                partnership together.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button asChild size="lg" className="bg-white text-black hover:bg-gray-100">
                  <Link href="/contact">
                    Request a Quote
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                  <Link href="/products">
                    Browse Products
                  </Link>
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}