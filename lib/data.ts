import { Product, Certification } from "@/types";

export const products: Product[] = [
  {
    id: "ceylon-cinnamon-quills",
    name: "Ceylon Cinnamon Quills",
    category: "Cinnamon",
    grade: "Alba (Premium)",
    image: "/products/q.jpg",
    description: "Premium Ceylon Cinnamon quills, hand-rolled from the finest inner bark. Delicate, sweet, and complex flavor profile.",
    specifications: [
      { label: "Origin", value: "Sri Lanka (Ceylon)" },
      { label: "Grade", value: "Alba - Premium" },
      { label: "Moisture Content", value: "< 12%" },
      { label: "Volatile Oil", value: "> 0.8%" },
      { label: "Packaging", value: "Food-grade sealed cartons" }
    ],
    benefits: [
      "True Ceylon variety (Cinnamomum verum)",
      "Low coumarin content",
      "Rich in antioxidants",
      "Ethically sourced from certified farms"
    ]
  },
  {
    id: "cinnamon-powder",
    name: "Ceylon Cinnamon Powder",
    category: "Cinnamon",
    grade: "Fine Ground",
    image: "/products/powder.jpg",
    description: "Ultra-fine Ceylon cinnamon powder, freshly ground from premium quills. Perfect for culinary and therapeutic applications.",
    specifications: [
      { label: "Origin", value: "Sri Lanka" },
      { label: "Mesh Size", value: "60-80 mesh" },
      { label: "Moisture Content", value: "< 10%" },
      { label: "Purity", value: "100%" }
    ],
    benefits: [
      "Freshly ground to order",
      "No additives or preservatives",
      "Superior aroma retention",
      "Ideal for health supplements"
    ]
  },
  {
    id: "cinnamon-essential-oil",
    name: "Cinnamon Leaf Essential Oil",
    category: "Essential Oils",
    image: "/products/oil.webp",
    description: "Pure, steam-distilled cinnamon leaf essential oil. High eugenol content with powerful aromatic and therapeutic properties.",
    specifications: [
      { label: "Extraction", value: "Steam Distillation" },
      { label: "Purity", value: "> 99.5%" },
      { label: "Eugenol Content", value: "70-85%" },
      { label: "Appearance", value: "Clear to pale yellow" }
    ],
    benefits: [
      "100% pure and natural",
      "Third-party tested",
      "GC-MS certified",
      "Sustainable extraction process"
    ]
  },
  {
    id: "vanilla-beans",
    name: "Premium Vanilla Beans",
    category: "Vanilla",
    grade: "Gourmet Grade A",
    image: "/products/beans.jpg",
    description: "Hand-selected, plump vanilla beans with high moisture content and exceptional flavor complexity.",
    specifications: [
      { label: "Origin", value: "Sri Lanka" },
      { label: "Length", value: "15-18 cm" },
      { label: "Moisture Content", value: "30-35%" },
      { label: "Vanillin Content", value: "> 2%" }
    ],
    benefits: [
      "Gourmet grade quality",
      "High vanillin concentration",
      "Flexible and aromatic",
      "Traceable to source farms"
    ]
  },
  {
    id: "nutmeg-whole",
    name: "Whole Nutmeg",
    category: "Nutmeg",
    image: "/products/nut.jpg",
    description: "Premium whole nutmeg with intense aroma and rich, warm flavor. Carefully harvested and sun-dried.",
    specifications: [
      { label: "Origin", value: "Sri Lanka" },
      { label: "Size", value: "22-24 mm" },
      { label: "Moisture Content", value: "< 10%" },
      { label: "Volatile Oil", value: "> 6%" }
    ],
    benefits: [
      "Single-origin quality",
      "Hand-selected nuts",
      "Maximum freshness",
      "Rich essential oil content"
    ]
  },
  {
    id: "black-pepper",
    name: "Ceylon Black Pepper",
    category: "Pepper",
    grade: "Premium",
    image: "/products/bp.jpg",
    description: "Bold and pungent black pepper with high piperine content. Sourced from organic highland estates.",
    specifications: [
      { label: "Origin", value: "Sri Lanka" },
      { label: "Piperine Content", value: "> 5%" },
      { label: "Moisture Content", value: "< 12%" },
      { label: "Bulk Density", value: "500-600 g/L" }
    ],
    benefits: [
      "Organic certified",
      "High piperine for potency",
      "Clean processing",
      "Full traceability"
    ]
  }
];

export const certifications: Certification[] = [
  {
    id: "iso-22000",
    name: "ISO 22000",
    logo: "/certs/iso.webp",
    description: "Food Safety Management System"
  },
  {
    id: "usda-organic",
    name: "USDA Organic",
    logo: "/certs/usda.gif",
    description: "Certified Organic"
  },
  {
    id: "eu-organic",
    name: "EU Organic",
    logo: "/certs/eu.png",
    description: "European Organic Certification"
  },
  {
    id: "fair-trade",
    name: "Fair Trade",
    logo: "/certs/fairtrade.png",
    description: "Fair Trade Certified"
  }
];

export const supplyChainSteps = [
  {
    step: 1,
    title: "Ethical Farming",
    description: "Partner farms practicing sustainable agriculture and fair labor standards",
    icon: "Sprout",
  },
  {
    step: 2,
    title: "Careful Harvesting",
    description: "Hand-harvested at peak maturity to ensure maximum quality and flavor",
    icon: "Hand"
  },
  {
    step: 3,
    title: "Clean Processing",
    description: "State-of-the-art facilities with strict hygiene and quality protocols",
    icon: "Factory"
  },
  {
    step: 4,
    title: "Quality Assurance",
    description: "Rigorous testing and third-party certification for every batch",
    icon: "ShieldCheck"
  },
  {
    step: 5,
    title: "Secure Export",
    description: "Temperature-controlled logistics ensuring product integrity worldwide",
    icon: "Ship"
  }
];