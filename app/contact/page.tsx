import { SectionHeader } from "@/components/shared/section-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { ContactForm } from "@/components/contact/contact-form";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Head Office",
    details: ["123 Spice Export Avenue", "Colombo 00100", "Sri Lanka"],
  },
  {
    icon: Phone,
    title: "Phone",
    details: ["+94 11 234 5678", "+94 77 123 4567 (Mobile)"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["export@ceylonessence.lk", "info@ceylonessence.lk"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: [
      "Monday - Friday: 8:00 AM - 6:00 PM",
      "Saturday: 9:00 AM - 1:00 PM",
      "(GMT+5:30 Sri Lanka Time)",
    ],
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="py-16 bg-gradient-to-br from-primary-50 to-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <SectionHeader
              subtitle="Get in Touch"
              title="Let's Start a Partnership"
              description="Whether you're interested in placing an order, requesting samples, or learning more about our products and processes, we're here to help."
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <ScrollReveal>
              <ContactForm />
            </ScrollReveal>

            {/* Contact Information */}
            <div className="space-y-8">
              <ScrollReveal delay={200}>
                <div>
                  <h3 className="text-2xl font-bold text-black mb-6">
                    Contact Information
                  </h3>
                  <div className="space-y-6">
                    {contactInfo.map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <div key={index} className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Icon className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-black mb-1">
                              {item.title}
                            </h4>
                            {item.details.map((detail, idx) => (
                              <p key={idx} className="text-gray-600 text-sm">
                                {detail}
                              </p>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </ScrollReveal>

              {/* Map Placeholder */}
              <ScrollReveal delay={300}>
                <Card className="border-none shadow-lg overflow-hidden">
                  <CardContent className="p-0">
                    <div className="aspect-video bg-gradient-to-br from-primary-200 to-primary-100 flex items-center justify-center">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d464.5131105567349!2d79.86453305789257!3d6.92087982604499!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo!5e0!3m2!1sen!2slk!4v1762280944819!5m2!1sen!2slk"
                        width="600"
                        height="450"
                        style={{ border: "none" }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      ></iframe>
                      
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>

              {/* Additional Info */}
              <ScrollReveal delay={400}>
                <div className="bg-cream rounded-lg p-6">
                  <h4 className="font-semibold text-black mb-3">
                    Need Samples?
                  </h4>
                  <p className="text-sm text-gray-600 mb-4">
                    We offer complimentary sample sets for qualified wholesale
                    and commercial buyers. Please mention your requirements in
                    the message above or contact us directly.
                  </p>
                  <p className="text-xs text-gray-500">
                    * Minimum order quantities apply for commercial purchases
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Section */}
      <section className="py-16 bg-gradient-to-br from-amber-900 to-slate-900 text-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Prefer to Talk Directly?
              </h2>
              <p className="text-xl text-gray-100">
                Our export specialists are available to discuss your specific
                needs, provide detailed quotations, and answer any technical
                questions.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <a
                  href="tel:+94112345678"
                  className="inline-flex items-center justify-center gap-2 h-11 px-8 bg-white text-black rounded-md font-medium hover:bg-gray-100 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href="mailto:export@ceylonessence.lk"
                  className="inline-flex items-center justify-center gap-2 h-11 px-8 border-2 border-white text-white rounded-md font-medium hover:bg-white hover:text-black transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Email Us
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
