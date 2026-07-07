export interface Product {
  id: string;
  name: string;
  category: "script" | "nui" | "source";
  price: number;
  resmon: string;
  description: string;
  shortDescription: string;
  features: string[];
  nativeFunctions: string[];
  videoUrl: string;
  image: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  content: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export type ProductCategory = "all" | Product["category"];
