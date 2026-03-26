export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  variants: string[];
}

export interface Vendor {
  id: string;
  name: string;
  location: string;
  material: string;
  type: string;
  description: string;
  website: string;
  certificate: string;
  logo: string;
  products: Product[];
  services: string[];
  materials: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}
