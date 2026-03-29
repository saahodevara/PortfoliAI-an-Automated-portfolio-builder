
import 'dotenv/config';
import { db } from '../firebase';
import { collection, doc, setDoc, getDoc } from 'firebase/firestore';
import { TEMPLATE_REGISTRY } from '../src/lib/generator/templates_registry';

const seedTemplates = async () => {
    console.log('Starting template seeding...');
    const templatesCollection = collection(db, 'templates');

    for (const template of TEMPLATE_REGISTRY) {
        try {
            const templateRef = doc(templatesCollection, template.id);
            const templateSnap = await getDoc(templateRef);

            if (templateSnap.exists()) {
                console.log(`Template ${template.id} already exists. Skipping...`); // Or update if preferred
            } else {
                await setDoc(templateRef, template);
                console.log(`Uploaded template: ${template.id}`);
            }
        } catch (error) {
            console.error(`Error uploading template ${template.id}:`, error);
        }
    }

    console.log('Template seeding complete.');
    process.exit(0);
};

seedTemplates().catch(console.error);
