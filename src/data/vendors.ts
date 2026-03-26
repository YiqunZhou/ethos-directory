import { Vendor, Product } from '../types';

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Product 1',
    description: 'A high-quality product designed for durability and performance. Description of the product. Description of the product. Description of the product.',
    image: 'https://picsum.photos/seed/p1/400/400',
    variants: ['Variant 1', 'Variant 2', 'Variant 3']
  },
  {
    id: 'p2',
    name: 'Product 2',
    description: 'Another high-quality product designed for durability and performance. Description of the product. Description of the product. Description of the product.',
    image: 'https://picsum.photos/seed/p2/400/400',
    variants: ['Variant 1', 'Variant 2', 'Variant 3']
  },
  {
    id: 'p3',
    name: 'Product 3',
    description: 'A third high-quality product designed for durability and performance. Description of the product. Description of the product. Description of the product.',
    image: 'https://picsum.photos/seed/p3/400/400',
    variants: ['Variant 1', 'Variant 2', 'Variant 3']
  },
  {
    id: 'p4',
    name: 'Product 4',
    description: 'A fourth high-quality product designed for durability and performance. Description of the product. Description of the product. Description of the product.',
    image: 'https://picsum.photos/seed/p4/400/400',
    variants: ['Variant 1', 'Variant 2', 'Variant 3']
  },
  {
    id: 'p5',
    name: 'Product 5',
    description: 'A fifth high-quality product designed for durability and performance. Description of the product. Description of the product. Description of the product.',
    image: 'https://picsum.photos/seed/p5/400/400',
    variants: ['Variant 1', 'Variant 2', 'Variant 3']
  },
  {
    id: 'p6',
    name: 'Product 6',
    description: 'A sixth high-quality product designed for durability and performance. Description of the product. Description of the product. Description of the product.',
    image: 'https://picsum.photos/seed/p6/400/400',
    variants: ['Variant 1', 'Variant 2', 'Variant 3']
  }
];

export const MOCK_VENDORS: Vendor[] = Array.from({ length: 20 }).map((_, i) => ({
  id: `v-${i}`,
  name: i % 3 === 0 ? "Amalgamated Bank" : i % 2 === 0 ? "Precision Metals Co." : "Global Fabricators",
  location: "Toronto, CA",
  material: i % 2 === 0 ? "Metal" : "Fabric",
  type: "Vendor",
  description: "A leading provider of high-quality materials and manufacturing services for the ecommerce industry. Specializing in sustainable sourcing and precision engineering. Brief Introduction of the company. Brief Introduction of the company. Brief Introduction of the company.",
  website: "www.companywebsite.com",
  certificate: "ISO 9001:2015 Certified",
  logo: "https://picsum.photos/seed/logo/200/100",
  products: MOCK_PRODUCTS,
  services: ["Service 1", "Service 2", "Service 3"],
  materials: ["Material 1", "Material 2", "Material 3"]
}));
