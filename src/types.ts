/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Smartphone {
  id: string;
  brand: string;
  model: string;
  series: 'premium' | 'flagship' | 'mid-range' | 'budget';
  specs: {
    processor: string;
    screen: string;
    camera: string;
    battery: string;
    storage: string[];
    colors: { name: string; hex: string }[];
  };
  highlight: string;
  badge?: string;
  isPreOwned?: boolean;
  grade?: 'Like New' | 'Excellent' | 'Superb';
  imagePlaceholderColor: string;
  tags: string[];
}

export interface Accessory {
  id: string;
  name: string;
  brand: string;
  category: 'audio' | 'power' | 'protection' | 'wearable';
  compatibility: string;
  highlight: string;
  rating: number;
  imagePlaceholderColor: string;
}

export interface RepairService {
  id: string;
  title: string;
  description: string;
  duration: string;
  priceEstimate?: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  date: string;
  verified: boolean;
}

export interface StoreLocation {
  id: string;
  name: string;
  address: string;
  landmark: string;
  phone: string;
  whatsApp: string;
  mapEmbedUrl: string;
  timings: string;
}
