import { SectionHeader } from "@/components/shared/section-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SupplyChain } from "@/components/about/supply-chain";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { certifications } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary-50 to-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <SectionHeader
              subtitle="About Us"
              title="Committed to Excellence Since 1995"
              description="From humble beginnings as a small family farm to becoming a trusted global exporter, our journey has always been guided by integrity, quality, and sustainability."
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <img src="/1.jpg" alt="" className="rounded" />
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-black">
                  Our Story: Rooted in Tradition, Driven by Innovation
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  Founded in 1995 by third-generation spice cultivators, Ceylon Essence began 
                  with a simple mission: to share the extraordinary quality of true Ceylon spices 
                  with the world while honoring the land and communities that produce them.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Today, we work directly with over 200 certified organic farms across Sri Lanka&apos;s 
                  premier growing regions. Our state-of-the-art processing facility combines 
                  traditional methods with modern technology to preserve the authentic character 
                  of each spice.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  We&apos;re proud to serve over 50 countries worldwide, from boutique specialty brands 
                  to major multinational corporations, all united by their commitment to quality 
                  and ethical sourcing.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Ethical Sourcing */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <SectionHeader
              subtitle="Ethical Sourcing"
              title="Sustainability at Every Step"
              description="Our commitment to the environment and farming communities goes beyond certifications—it's embedded in everything we do."
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <ScrollReveal delay={100}>
              <Card className="border-none shadow-sm">
                <CardContent className="p-8 space-y-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">1</span>
                  </div>
                  <h3 className="text-xl font-bold text-black">Fair Trade Partnerships</h3>
                  <p className="text-gray-600">
                    We pay above-market prices and provide long-term contracts, ensuring 
                    stable incomes for farming families and investment in community development.
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <Card className="border-none shadow-sm">
                <CardContent className="p-8 space-y-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">2</span>
                  </div>
                  <h3 className="text-xl font-bold text-black">Regenerative Agriculture</h3>
                  <p className="text-gray-600">
                    Our partner farms use crop rotation, natural composting, and biodiversity 
                    conservation to enhance soil health and ecosystem resilience.
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <Card className="border-none shadow-sm">
                <CardContent className="p-8 space-y-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">3</span>
                  </div>
                  <h3 className="text-xl font-bold text-black">Zero Waste Processing</h3>
                  <p className="text-gray-600">
                    Our facility recycles 95% of organic waste into natural fertilizers and uses 
                    solar power for 60% of energy needs.
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Supply Chain */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <SectionHeader
              subtitle="Our Process"
              title="Transparent Supply Chain"
              description="From farm to export, every step is documented, verified, and optimized for quality and sustainability."
            />
          </ScrollReveal>

          <div className="mt-16">
            <SupplyChain />
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <SectionHeader
              subtitle="Certifications & Standards"
              title="Globally Recognized Quality"
              description="Our certifications reflect our unwavering commitment to safety, quality, and ethical practices."
            />
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
            {certifications.map((cert, index) => (
              <ScrollReveal key={cert.id} delay={index * 100}>
                <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-8 text-center space-y-4">
                    <div className="w-24 h-24 mx-auto bg-white rounded-lg flex items-center justify-center border border-gray-200">
                     <img src={cert.logo} alt="" />
                    </div>
                    <div>
                      <h4 className="font-bold text-black mb-1">{cert.name}</h4>
                      <p className="text-xs text-gray-600">{cert.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}