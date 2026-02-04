import { LucideIcon } from 'lucide-react';

export type LocalizedContent = {
  id: string;
  en: string;
};

export interface NavLink {
  label: LocalizedContent;
  path: string;
}

export interface Product {
  id: string;
  name: string; // Keep names simple or localized if needed, usually product names are consistent, but let's localize categories/desc
  category: LocalizedContent;
  description: LocalizedContent;
  image: string;
  features: LocalizedContent[];
}

export interface Service {
  title: LocalizedContent;
  description: LocalizedContent;
  icon: LucideIcon;
  path: string;
}

export interface Industry {
  title: LocalizedContent;
  description: LocalizedContent;
  image: string;
}

export interface NewsItem {
  id: string;
  title: LocalizedContent;
  date: string;
  category: string;
  summary: LocalizedContent;
  image: string;
}

export interface DownloadItem {
  title: string;
  type: 'Catalog' | 'Datasheet' | 'Brochure' | 'Company Profile';
  size: string;
}