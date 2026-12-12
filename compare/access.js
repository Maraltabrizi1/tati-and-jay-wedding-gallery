import { assetRoots } from './distribution.js';

const storageKey = 'tati-jay.private-comparison.v1';
const base = new URL('.', import.meta.url);
const imagePath = /^assets\/[a-f0-9]{32,64}\.bin$/;
let active = null;
let requestGroup = new AbortController();

function readKey(input) {
  const raw = String(input || '').trim();
  if (/^[A-Za-z0-9_-]{43}$/.test(raw)) return raw;
  const hash = raw.startsWith('#') ? raw.slice(1) : raw.split('#', 2)[1] || '';
  const value = new URLSearchParams(hash).get('key') || '';
  return /^[A-Za-z0-9_-]{43}$/.test(value) ? value : '';
}

function clearFragment() {
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
}

export function getComparisonInvite() {
  if (location.hash) {
    const incoming = readKey(location.hash);
    clearFragment();
    if (incoming) return incoming;
  }
  try { return sessionStorage.getItem(storageKey) || ''; } catch { return ''; }
}

export function lockComparison() {
  requestGroup.abort();
  requestGroup = new AbortController();
  active = null;
  clearFragment();
  try { sessionStorage.removeItem(storageKey); } catch { /* Storage can be disabled. */ }
}

async function openEnvelope(url, key, signal, cache) {
  const response = await fetch(url, { cache, credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error', signal });
  if (!response.ok) throw Error('The comparison file could not be loaded.');
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.length < 29) throw Error('The comparison file is incomplete.');
  const result = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.subarray(0, 12), tagLength: 128 }, key, bytes.subarray(12));
  signal.throwIfAborted();
  return result;
}

export async function unlockComparison(input) {
  const value = readKey(input);
  lockComparison();
  const signal = requestGroup.signal;
  if (!value) throw Error('Enter your private comparison invitation.');
  const raw = Uint8Array.from(atob(value.replace(/-/g, '+').replace(/_/g, '/') + '='), ch => ch.charCodeAt(0));
  const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  raw.fill(0);
  const data = await openEnvelope(new URL('catalog.bin', base), key, signal, 'no-cache');
  const catalog = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(data));
  if (catalog.version !== 1 || !Array.isArray(catalog.photos) || !catalog.photos.length) throw Error('The comparison catalog is unavailable.');
  const paths = new Set();
  for (const photo of catalog.photos) {
    for (const view of [photo.original, ...(photo.editions || [])]) {
      if (!view) continue;
      for (const path of [view.preview, view.thumb]) {
        if (!imagePath.test(path)) throw Error('A comparison file reference is incomplete.');
        paths.add(path);
      }
    }
  }
  signal.throwIfAborted();
  active = { key, paths };
  try { sessionStorage.setItem(storageKey, value); } catch { /* Invitation works for this page. */ }
  return catalog;
}

export async function loadImage(path, signal) {
  if (!active || !active.paths.has(path)) throw Error('Open your private photo comparison first.');
  const group = requestGroup.signal;
  const child = new AbortController();
  const abort = () => child.abort();
  for (const s of [group, signal]) {
    if (!s) continue;
    if (s.aborted) abort(); else s.addEventListener('abort', abort, { once: true });
  }
  try {
    const file = path.slice('assets/'.length);
    const shard = parseInt(file[0], 16) % assetRoots.length;
    const url = new URL(path, assetRoots.length ? assetRoots[shard] : base);
    const media = await openEnvelope(url, active.key, child.signal, 'default');
    return new Blob([media], { type: 'image/jpeg' });
  } finally {
    for (const s of [group, signal]) s?.removeEventListener('abort', abort);
  }
}
