/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  brand: string;
  rating: number;
  energyClass: string; // e.g. "A+++"
  image: string;
  description: string;
  specs: string[];
  stock: number;
  featured?: boolean;
  warranty: string; // e.g. "ضمان 10 سنوات"
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
}

export interface OrderDetails {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: "cash" | "card_on_delivery";
}

export type CategoryKey = "all" | "refrigerators" | "washers" | "screens" | "cooling" | "small_appliances";
