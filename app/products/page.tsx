import { ProductGrid } from "@/components/products/product-grid";
import { SectionHeader } from "@/components/shared/section-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Award, FileCheck, Leaf, TrendingUp } from "lucide-react";

const highlights = [
  {
    icon: Award,
    title: "Premium Grades",
    description: "Only the highest quality standards"
  },
  {
    icon: FileCheck,
    title: "Fully Certified",
    description: "ISO, USDA, and EU organic compliance"
  },
  {
    icon: Leaf,
    title: "100% Natural",
    description: "No additives or preservatives"
  },
  {
    icon: TrendingUp,
    title: "Traceable",
    description: "Complete supply chain visibility"
  }
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="py-16 bg-gradient-to-br from-primary-50 to-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <SectionHeader
              subtitle="Our Product Range"
              title="Premium Ceylon Spices & Essential Oils"
              description="Explore our complete portfolio of ethically sourced, certified organic products. Each item is carefully selected and tested to exceed international quality standards."
            />
          </ScrollReveal>

          {/* Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={index} delay={index * 100}>
                  <Card className="text-center border-none shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-6 space-y-2">
                      <div className="w-12 h-12 mx-auto bg-primary-100 rounded-full flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-black">{item.title}</h3>
                      <p className="text-xs text-gray-600">{item.description}</p>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <ProductGrid />
        </div>
      </section>

      {/* Technical Info Section */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-black mb-6 text-center">
                Technical Specifications Available
              </h2>
              <p className="text-gray-600 text-center mb-8">
                Detailed product datasheets, certificates of analysis, and compliance documentation 
                available upon request for all products.
              </p>
              <div className="bg-white rounded-lg p-8 shadow-sm">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-black mb-3">Documentation Provided:</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-secondary rounded-full mr-2"></span>
                        Certificate of Analysis (CoA)
                      </li>
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-secondary rounded-full mr-2"></span>
                        GC-MS Reports (Essential Oils)
                      </li>
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-secondary rounded-full mr-2"></span>
                        Organic Certificates
                      </li>
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-secondary rounded-full mr-2"></span>
                        Phytosanitary Certificates
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-black mb-3">Testing Standards:</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-secondary rounded-full mr-2"></span>
                        Heavy metals screening
                      </li>
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-secondary rounded-full mr-2"></span>
                        Pesticide residue analysis
                      </li>
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-secondary rounded-full mr-2"></span>
                        Microbiological testing
                      </li>
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-secondary rounded-full mr-2"></span>
                        Moisture and volatile oil content
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}