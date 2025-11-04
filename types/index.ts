export interface Product {
  id: string;
  name: string;
  category: string;
  grade?: string;
  image: string;
  description: string;
  specifications?: {
    label: string;
    value: string;
  }[];
  benefits?: string[];
}

export interface Certification {
  id: string;
  name: string;
  logo: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}