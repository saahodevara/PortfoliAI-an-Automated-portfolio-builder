import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from the root .env file
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const app = express();
const PORT = process.env.PORT || 5174;

// Middleware
app.use(cors());
// Parse raw body for the zip file upload
app.use(express.raw({ type: 'application/zip', limit: '50mb' }));
app.use(express.json());

const NETLIFY_API_KEY = process.env.NETLIFY_API;

if (!NETLIFY_API_KEY) {
  console.warn('Warning: NETLIFY_API is not set in the .env file. Deployments will fail.');
}

/** Polls Netlify until the deploy reaches 'ready' state or times out */
async function waitForDeploy(deployId: string, timeoutMs = 60000): Promise<any> {
  const startTime = Date.now();
  const pollInterval = 2000; // poll every 2 seconds

  while (Date.now() - startTime < timeoutMs) {
    await new Promise(r => setTimeout(r, pollInterval));

    const statusRes = await fetch(`https://api.netlify.com/api/v1/deploys/${deployId}`, {
      headers: { 'Authorization': `Bearer ${NETLIFY_API_KEY}` },
    });

    if (!statusRes.ok) break;

    const deploy = await statusRes.json();
    console.log(`Deploy state: ${deploy.state}`);

    if (deploy.state === 'ready' || deploy.state === 'current') {
      return deploy;
    }
    if (deploy.state === 'error') {
      throw new Error(`Deploy failed with error: ${deploy.error_message}`);
    }
  }

  // Timed out — return null to fall back to the original URL
  return null;
}

// Deploy endpoint
app.post('/api/deploy', async (req, res) => {
  try {
    const { siteId, name } = req.query as { siteId?: string, name?: string };
    const zipBuffer = req.body;

    if (!zipBuffer || !Buffer.isBuffer(zipBuffer)) {
      return res.status(400).json({ error: 'No zip file provided in the request body.' });
    }

    if (!NETLIFY_API_KEY) {
      return res.status(500).json({ error: 'Netlify API key is missing on the server.' });
    }

    let targetSiteId = siteId;

    // 1. If no siteId is provided, create a new site
    if (!targetSiteId) {
      const createSiteBody: any = {};
      if (name) {
        createSiteBody.name = name;
      }

      console.log('Creating new Netlify site...');
      const createResponse = await fetch('https://api.netlify.com/api/v1/sites', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${NETLIFY_API_KEY}`,
        },
        body: JSON.stringify(createSiteBody),
      });

      if (!createResponse.ok) {
        const err = await createResponse.text();
        console.error('Failed to create site:', err);
        return res.status(createResponse.status).json({ error: 'Failed to create Netlify site', details: err });
      }

      const siteData = await createResponse.json();
      targetSiteId = siteData.site_id;
      console.log(`Site created successfully: ${siteData.url} (ID: ${targetSiteId})`);
    }

    // 2. Deploy the zip file to the site
    console.log(`Deploying zip file to site ${targetSiteId}...`);
    const deployResponse = await fetch(`https://api.netlify.com/api/v1/sites/${targetSiteId}/deploys`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/zip',
        'Authorization': `Bearer ${NETLIFY_API_KEY}`,
      },
      body: zipBuffer as unknown as RequestInit['body'],
    });

    if (!deployResponse.ok) {
      const err = await deployResponse.text();
      console.error('Failed to deploy site:', err);
      return res.status(deployResponse.status).json({ error: 'Failed to deploy to Netlify', details: err });
    }

    const deployData = await deployResponse.json();
    console.log(`Deploy submitted! Deploy ID: ${deployData.id}. Waiting for deploy to become ready...`);

    // 3. Poll for 'ready' state so the URL is live when we return it
    let finalDeploy = await waitForDeploy(deployData.id);

    const liveSiteUrl = finalDeploy?.ssl_url || finalDeploy?.url || deployData.url;
    const liveDeployUrl = finalDeploy?.deploy_ssl_url || finalDeploy?.deploy_url || deployData.deploy_url;

    console.log(`Deployment live! URL: ${liveSiteUrl}`);

    res.json({
      success: true,
      siteId: targetSiteId,
      deployId: deployData.id,
      url: liveSiteUrl,
      deployUrl: liveDeployUrl,
    });
  } catch (error) {
    console.error('Deployment error:', error);
    res.status(500).json({ error: 'Internal server error during deployment', details: (error as Error).message });
  }
});

app.listen(PORT, () => {
  console.log(`Deployment backend server running on http://localhost:${PORT}`);
  console.log(`NETLIFY_API Key configured: ${!!NETLIFY_API_KEY}`);
});
