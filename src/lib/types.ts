export type StockStatus = "Stokta" | "Siparişle";

export type RfqStatus = "Yeni" | "İncelendi" | "Teklif Verildi";

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  order: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  shortSummary: string;
  description: string;
  thickness: string;
  dimensions: string;
  usageArea: string;
  stockStatus: StockStatus;
  featured: boolean;
  image: string;
  specs: ProductSpec[];
  createdAt: string;
}

export interface RfqRequest {
  id: string;
  fullName: string;
  companyName?: string;
  phone: string;
  categories: string[];
  details: string;
  district: string;
  status: RfqStatus;
  notes?: string;
  createdAt: string;
}

export interface WorkingHoursItem {
  day: string;
  dayIndex: number; // 0 = Sunday, 1 = Monday ... 6 = Saturday
  hours: string;
  open: string | null; // "08:00"
  close: string | null; // "18:00"
  isClosed: boolean;
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  suffix?: string;
}

export interface SiteSettings {
  companyName: string;
  domain: string;
  address: string;
  districtCity: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappNumber: string; // e.g. 905441444322
  announcementText: string;
  announcementActive: boolean;
  heroTitle: string;
  heroSubtitle: string;
  aboutTitle: string;
  aboutText: string;
  aboutSecondaryText: string;
  workingHours: WorkingHoursItem[];
  stats: StatItem[];
}

export interface Database {
  categories: Category[];
  products: Product[];
  rfqRequests: RfqRequest[];
  settings: SiteSettings;
}
