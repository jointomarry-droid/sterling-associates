import { initSchema } from "./schema";
import { seedDatabase } from "./seed";

let initialized = false;

export function ensureDatabase() {
  if (initialized) return;
  initSchema();
  seedDatabase();
  initialized = true;
}
