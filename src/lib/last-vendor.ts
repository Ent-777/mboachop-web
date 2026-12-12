
const STORAGE_KEY = "last-vendor";

export function rememberVendor(
  id: string,
  storage: Storage = localStorage,
): void {
  try {
    storage.setItem(STORAGE_KEY, id);
  } catch {
    // Storage may be unavailable.
  }
}

export function lastVendor(
  storage: Storage = localStorage,
): string | undefined {
  try {
    return storage.getItem(STORAGE_KEY) ?? undefined;
  } catch {
    return undefined;
  }
}
