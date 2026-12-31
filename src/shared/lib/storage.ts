/** localStorage with an in-memory fallback for when it is blocked or full. */
const memory = new Map<string, string>();

export function uid(): string {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6]! & 0x0f) | 0x40;
  bytes[8] = (bytes[8]! & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function storageGet(key: string): string | null {
  try {
    const value = localStorage.getItem(key);
    if (value !== null) return value;
  } catch {}
  return memory.get(key) ?? null;
}

export function storageSet(key: string, value: string): boolean {
  memory.set(key, value);
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = storageGet(key);
    return raw ? ((JSON.parse(raw) as T) ?? structuredClone(fallback)) : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

export function writeJson(key: string, value: unknown): boolean {
  return storageSet(key, JSON.stringify(value));
}

export const STORAGE_UNAVAILABLE = 'Browser storage is unavailable or full. This change is only available on this screen.';
