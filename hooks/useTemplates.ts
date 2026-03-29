
import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { Template } from '../types';
import { TEMPLATE_REGISTRY } from '../src/lib/generator/templates_registry';

export const useTemplates = () => {
    const [templates, setTemplates] = useState<Template[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchTemplates = async () => {
            try {
                const templatesCollection = collection(db, 'templates');
                // Simple query, can add orderBy later if we add a 'createdAt' or 'order' field
                const q = query(templatesCollection);
                const querySnapshot = await getDocs(q);

                const fetchedTemplates: Template[] = [];
                querySnapshot.forEach((doc) => {
                    fetchedTemplates.push(doc.data() as Template);
                });

                if (fetchedTemplates.length > 0) {
                    setTemplates(fetchedTemplates);
                } else {
                    // Fallback to local registry if Firestore is empty/fails
                    console.warn("No templates found in Firestore, using local registry.");
                    setTemplates(TEMPLATE_REGISTRY as any);
                }
            } catch (err) {
                console.error("Error fetching templates:", err);
                setError("Failed to load templates. Using local backup.");
                setTemplates(TEMPLATE_REGISTRY as any);
            } finally {
                setLoading(false);
            }
        };

        fetchTemplates();
    }, []);

    return { templates, loading, error };
};
