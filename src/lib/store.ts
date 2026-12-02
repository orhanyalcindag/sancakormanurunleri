import fs from "node:fs";
import path from "node:path";
import { Database, Product, Category, RfqRequest, SiteSettings, RfqStatus } from "./types";
import { DEFAULT_SEED_DATA } from "./seed";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "db.json");

function ensureDb(): Database {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_SEED_DATA, null, 2), "utf-8");
    return structuredClone(DEFAULT_SEED_DATA);
  }
  try {
    const raw = fs.readFileSync(DB_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<Database>;
    const merged: Database = {
      categories: parsed.categories?.length ? parsed.categories : DEFAULT_SEED_DATA.categories,
      products: parsed.products ?? DEFAULT_SEED_DATA.products,
      rfqRequests: parsed.rfqRequests ?? DEFAULT_SEED_DATA.rfqRequests,
      settings: {
        ...DEFAULT_SEED_DATA.settings,
        ...(parsed.settings ?? {}),
        workingHours:
          parsed.settings?.workingHours?.length
            ? parsed.settings.workingHours
            : DEFAULT_SEED_DATA.settings.workingHours,
        stats:
          parsed.settings?.stats?.length ? parsed.settings.stats : DEFAULT_SEED_DATA.settings.stats,
      },
    };
    return merged;
  } catch {
    fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_SEED_DATA, null, 2), "utf-8");
    return structuredClone(DEFAULT_SEED_DATA);
  }
}

function writeDb(db: Database): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(db, null, 2), "utf-8");
  fs.renameSync(tmpPath, DB_PATH);
}

export function getDatabase(): Database {
  return ensureDb();
}

export function getSettings(): SiteSettings {
  return ensureDb().settings;
}

export function updateSettings(nextSettings: Partial<SiteSettings>): SiteSettings {
  const db = ensureDb();
  db.settings = {
    ...db.settings,
    ...nextSettings,
  };
  writeDb(db);
  return db.settings;
}

export function getCategories(): Category[] {
  return ensureDb().categories.sort((a, b) => a.order - b.order);
}

export function upsertCategory(category: Category): Category {
  const db = ensureDb();
  const idx = db.categories.findIndex((c) => c.id === category.id);
  if (idx >= 0) {
    db.categories[idx] = category;
  } else {
    db.categories.push(category);
  }
  writeDb(db);
  return category;
}

export function deleteCategory(id: string): boolean {
  const db = ensureDb();
  const prevLen = db.categories.length;
  db.categories = db.categories.filter((c) => c.id !== id);
  if (db.categories.length !== prevLen) {
    writeDb(db);
    return true;
  }
  return false;
}

export function getProducts(): Product[] {
  return ensureDb().products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return ensureDb().products.find((p) => p.slug === slug || p.id === slug);
}

export function upsertProduct(product: Product): Product {
  const db = ensureDb();
  const idx = db.products.findIndex((p) => p.id === product.id);
  if (idx >= 0) {
    db.products[idx] = product;
  } else {
    db.products.unshift(product);
  }
  writeDb(db);
  return product;
}

export function deleteProduct(id: string): boolean {
  const db = ensureDb();
  const prevLen = db.products.length;
  db.products = db.products.filter((p) => p.id !== id);
  if (db.products.length !== prevLen) {
    writeDb(db);
    return true;
  }
  return false;
}

export function getRfqRequests(): RfqRequest[] {
  return ensureDb().rfqRequests.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function createRfqRequest(
  input: Omit<RfqRequest, "id" | "status" | "createdAt">
): RfqRequest {
  const db = ensureDb();
  const newRfq: RfqRequest = {
    ...input,
    id: `rfq-${Date.now()}`,
    status: "Yeni",
    createdAt: new Date().toISOString(),
  };
  db.rfqRequests.unshift(newRfq);
  writeDb(db);
  return newRfq;
}

export function updateRfqStatus(id: string, status: RfqStatus, notes?: string): RfqRequest | null {
  const db = ensureDb();
  const target = db.rfqRequests.find((r) => r.id === id);
  if (!target) return null;
  target.status = status;
  if (typeof notes === "string") {
    target.notes = notes;
  }
  writeDb(db);
  return target;
}

export function deleteRfqRequest(id: string): boolean {
  const db = ensureDb();
  const prevLen = db.rfqRequests.length;
  db.rfqRequests = db.rfqRequests.filter((r) => r.id !== id);
  if (db.rfqRequests.length !== prevLen) {
    writeDb(db);
    return true;
  }
  return false;
}

export function slugifyTr(text: string): string {
  const trMap: Record<string, string> = {
    ç: "c",
    ğ: "g",
    ı: "i",
    İ: "i",
    ö: "o",
    ş: "s",
    ü: "u",
    Ç: "c",
    Ğ: "g",
    Ö: "o",
    Ş: "s",
    Ü: "u",
  };
  return text
    .split("")
    .map((ch) => trMap[ch] ?? ch)
    .join("")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
