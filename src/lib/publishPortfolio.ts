// src/lib/publishPortfolio.ts
// Firestore helpers for publishing/fetching public portfolios.

import {
  collection,
  doc,
  setDoc,
  getDocs,
  getDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../../firebase';
import type { PortfolioData } from '../../types';

export type PublishedCategory = 'fresher' | 'employee' | 'business';

export interface PublishedPortfolio {
  portfolioId: string;
  userId: string;
  userName: string;
  templateId: string;
  category: PublishedCategory;
  content: PortfolioData;
  publishedAt: string; // ISO string
  name: string;
  tags: string[];
}

const COL = 'published_portfolios';

// ── Sanitize: strip undefined values (Firestore rejects them) ──────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function sanitize<T>(obj: T): T {
  if (Array.isArray(obj)) {
    return obj.map(sanitize) as unknown as T;
  }
  if (obj !== null && typeof obj === 'object') {
    return Object.fromEntries(
      Object.entries(obj as Record<string, unknown>)
        .filter(([, v]) => v !== undefined)
        .map(([k, v]) => [k, sanitize(v)])
    ) as T;
  }
  return obj;
}

// ── Write ──────────────────────────────────────────────────────────────────────

export async function publishPortfolio(
  portfolioId: string,
  content: PortfolioData,
  userId: string,
  userName: string,
  category: PublishedCategory,
  tags: string[] = []
): Promise<string> {
  const docRef = doc(db, COL, portfolioId);

  // Sanitize content first so no undefined sneaks into Firestore
  const cleanContent = sanitize(content);

  const record = sanitize({
    portfolioId,
    userId,
    userName,
    templateId: cleanContent.templateId || 'unknown',
    category,
    content: cleanContent,
    publishedAt: serverTimestamp(),
    name: cleanContent.name || 'Unknown',
    tags: tags.filter(Boolean),
  });

  await setDoc(docRef, record, { merge: true });
  return portfolioId;
}

// ── Read (listing) ─────────────────────────────────────────────────────────────

export async function getPublishedPortfolios(
  category?: PublishedCategory,
): Promise<PublishedPortfolio[]> {
  const col = collection(db, COL);
  const q = category && category !== 'all' as any
    ? query(col, where('category', '==', category), orderBy('publishedAt', 'desc'))
    : query(col, orderBy('publishedAt', 'desc'));

  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const data = d.data() as PublishedPortfolio & { publishedAt: unknown };
    const ts = data.publishedAt as { toDate?: () => Date } | null;
    return {
      ...data,
      publishedAt: ts?.toDate ? ts.toDate().toISOString() : new Date().toISOString(),
    } as PublishedPortfolio;
  });
}

// ── Read (single) ──────────────────────────────────────────────────────────────

export async function getPublishedPortfolio(
  portfolioId: string,
): Promise<PublishedPortfolio | null> {
  const snap = await getDoc(doc(db, COL, portfolioId));
  if (!snap.exists()) return null;
  const data = snap.data() as PublishedPortfolio & { publishedAt: unknown };
  const ts = data.publishedAt as { toDate?: () => Date } | null;
  return {
    ...data,
    publishedAt: ts?.toDate ? ts.toDate().toISOString() : new Date().toISOString(),
  } as PublishedPortfolio;
}
