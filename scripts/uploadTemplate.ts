
import 'dotenv/config';
import { db } from '../firebase';
import { collection, doc, setDoc } from 'firebase/firestore';
import fs from 'fs';
import path from 'path';

// Usage: npx tsx scripts/uploadTemplate.ts <path-to-template.json>

const uploadTemplate = async () => {
    const args = process.argv.slice(2);
    if (args.length !== 1) {
        console.error('Usage: npx tsx scripts/uploadTemplate.ts <path-to-template.json>');
        process.exit(1);
    }

    const filePath = args[0];
    const absolutePath = path.resolve(filePath);

    if (!fs.existsSync(absolutePath)) {
        console.error(`File not found: ${absolutePath}`);
        process.exit(1);
    }

    try {
        const fileContent = fs.readFileSync(absolutePath, 'utf-8');
        const template = JSON.parse(fileContent);

        if (!template.id) {
            console.error('Error: Template JSON must contain an "id" field.');
            process.exit(1);
        }

        console.log(`Uploading template: ${template.id}...`);
        const templatesCollection = collection(db, 'templates');
        const templateRef = doc(templatesCollection, template.id);

        await setDoc(templateRef, template);
        console.log(`Successfully uploaded template: ${template.id}`);

    } catch (error) {
        console.error('Error processing/uploading template:', error);
        process.exit(1);
    }

    process.exit(0);
};

uploadTemplate().catch(console.error);
