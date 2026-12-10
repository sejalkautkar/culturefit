import type {
  CatalogData,
  EditorialLook,
  Gender,
  GeneratedLook,
  LookPieces,
  PinterestPreset,
  Slot,
} from './types';

export interface CatalogResponse {
  catalog: CatalogData;
  editorial_looks: EditorialLook[];
  pinterest_presets: PinterestPreset[];
}

export interface GenerateLooksPayload {
  gender: Gender;
  budget: number;
  prompt: string;
  inspo_label?: string | null;
  inspo_tags?: string[] | null;
}

export interface GenerateLooksResponse {
  looks: GeneratedLook[];
  source: 'gemini' | 'fallback';
}

export interface RemixLookPayload {
  gender: Gender;
  piece_ids: Record<Slot, string>;
  locked_slots: Record<Slot, boolean>;
  nudge?: string;
}

export interface RemixLookResponse {
  pieces: LookPieces;
  changed_count: number;
  source: 'gemini' | 'fallback' | 'none';
}

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

export async function fetchCatalog(): Promise<CatalogResponse> {
  const res = await fetch(`${API_BASE}/api/catalog`);
  if (!res.ok) throw new Error('Failed to load catalog');
  return res.json();
}

async function postJsonWithTimeout<T>(
  url: string,
  payload: unknown,
  timeoutMs = 12000
): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`Request failed (${res.status})`);
    return res.json();
  } finally {
    window.clearTimeout(timer);
  }
}

export async function generateLooksApi(
  payload: GenerateLooksPayload
): Promise<GenerateLooksResponse> {
  return postJsonWithTimeout<GenerateLooksResponse>(
    `${API_BASE}/api/style/generate`,
    payload
  );
}

export async function remixLookApi(
  payload: RemixLookPayload
): Promise<RemixLookResponse> {
  return postJsonWithTimeout<RemixLookResponse>(
    `${API_BASE}/api/style/remix`,
    payload
  );
}
