import type { Product, Category, User, Order } from "../types";

export const MOCK_CATEGORIES: Category[] = [
  {
    id: 1,
    name: "Smartphones",
    slug: "smartphones",
    description: "Latest mobile devices",
    parentId: null,
  },
  {
    id: 2,
    name: "Laptops",
    slug: "laptops",
    description: "Powerful computing for work and play",
    parentId: null,
  },
  {
    id: 3,
    name: "Accessories",
    slug: "accessories",
    description: "Essential tech add-ons",
    parentId: null,
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    slug: "iphone-15-pro",
    price: 18999000,
    description: "The latest iPhone with Titanium build and A17 Pro chip.",
    images: [
      "https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=800&auto=format&fit=crop",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=300&auto=format&fit=crop",
    stock: 10,
    category: MOCK_CATEGORIES[0],
    brand: "Apple",
    rating: 4.8,
    reviewCount: 150,
    tags: ["smartphone", "ios", "apple"],
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: "MacBook Pro M3",
    slug: "macbook-pro-m3",
    price: 32999000,
    description: "Professional laptop with the revolutionary M3 chip.",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=300&auto=format&fit=crop",
    stock: 5,
    category: MOCK_CATEGORIES[1],
    brand: "Apple",
    rating: 4.9,
    reviewCount: 85,
    tags: ["laptop", "macos", "apple"],
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    name: "AirPods Pro 2",
    slug: "airpods-pro-2",
    price: 3999000,
    description: "Active noise cancellation and spatial audio.",
    images: [
      "https://images.unsplash.com/photo-1588423770574-91021160df63?q=80&w=800&auto=format&fit=crop",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1588423770574-91021160df63?q=80&w=300&auto=format&fit=crop",
    stock: 25,
    category: MOCK_CATEGORIES[2],
    brand: "Apple",
    rating: 4.7,
    reviewCount: 210,
    tags: ["audio", "earbuds", "apple"],
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 4,
    name: "Samsung S24 Ultra",
    slug: "samsung-s24-ultra",
    price: 21999000,
    description: "The ultimate Android phone with Galaxy AI.",
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=800&auto=format&fit=crop",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=300&auto=format&fit=crop",
    stock: 12,
    category: MOCK_CATEGORIES[0],
    brand: "Samsung",
    rating: 4.6,
    reviewCount: 120,
    tags: ["smartphone", "android", "samsung"],
    isActive: true,
    createdAt: new Date().toISOString(),
  },
];

export const MOCK_USER: User = {
  id: 1,
  name: "John Doe",
  email: "john@example.com",
  createdAt: new Date().toISOString(),
};

export const MOCK_ORDERS: Order[] = [
  {
    id: "ord-123",
    status: "delivered",
    items: [
      {
        productId: 1,
        productName: "iPhone 15 Pro",
        productImage: MOCK_PRODUCTS[0].thumbnail,
        quantity: 1,
        price: 18999000,
        subtotal: 18999000,
      },
    ],
    shippingAddress: {
      fullName: "John Doe",
      street: "123 Vue St",
      city: "Jakarta",
      province: "DKI Jakarta",
      postalCode: "12345",
      phone: "08123456789",
    },
    paymentMethod: "transfer",
    subtotal: 18999000,
    discount: 0,
    shipping: 0,
    tax: 2089890,
    total: 21088890,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
