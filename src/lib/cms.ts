import {
    doc,
    setDoc,
    getDoc,
    collection,
    addDoc,
    serverTimestamp,
    updateDoc
} from "firebase/firestore";
import { db } from "../../firebase";
import { PortfolioData } from "../../types";

export interface PortfolioMetadata {
    ownerId: string;
    templateId?: string;
    status: 'draft' | 'published';
    updatedAt: any;
}

/**
 * Saves a portfolio draft (main document)
 */
export const saveDraft = async (portfolioId: string, ownerId: string, data: PortfolioData) => {
    const portfolioRef = doc(db, "portfolios", portfolioId);

    await setDoc(portfolioRef, {
        ownerId,
        templateId: data.templateId || null,
        status: 'draft',
        updatedAt: serverTimestamp(),
        draftContent: data,
    }, { merge: true });
};

/**
 * Saves a version of the portfolio
 */
export const saveVersion = async (portfolioId: string, data: PortfolioData) => {
    const versionsRef = collection(db, "portfolios", portfolioId, "versions");

    await addDoc(versionsRef, {
        content: data,
        createdAt: serverTimestamp(),
    });
};

/**
 * Publishes the portfolio
 */
export const publishPortfolio = async (portfolioId: string, data: PortfolioData) => {
    const publishedRef = doc(db, "portfolios", portfolioId, "published", "latest");
    const portfolioRef = doc(db, "portfolios", portfolioId);

    await Promise.all([
        setDoc(publishedRef, {
            content: data,
            publishedAt: serverTimestamp(),
        }),
        updateDoc(portfolioRef, {
            status: 'published',
            updatedAt: serverTimestamp()
        })
    ]);
};

/**
 * Loads a portfolio by ID
 */
export const loadPortfolio = async (portfolioId: string) => {
    const portfolioRef = doc(db, "portfolios", portfolioId);
    const snap = await getDoc(portfolioRef);

    if (snap.exists()) {
        return snap.data();
    }
    return null;
};
