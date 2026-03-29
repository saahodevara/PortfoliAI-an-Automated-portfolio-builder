import JSZip from 'jszip';

export interface DeployResponse {
  success: boolean;
  siteId?: string;
  deployId?: string;
  url?: string;
  deployUrl?: string;
  error?: string;
  details?: string;
}

/**
 * Zips up files and calls the backend Express API to deploy to Netlify.
 * @param zipBlob A Blob containing the zipped portfolio files.
 * @param siteName Optional name for the new Netlify site.
 * @param siteId Optional ID if you are updating an existing site.
 * @returns DeployResponse object with deployed URL or error info.
 */
export async function deployToNetlify(
  zipBlob: Blob,
  siteName?: string,
  siteId?: string
): Promise<DeployResponse> {
  try {
    // 1. Construct the query params
    const queryParams = new URLSearchParams();
    if (siteName) queryParams.append('name', siteName);
    if (siteId) queryParams.append('siteId', siteId);
    
    const queryString = queryParams.toString() ? `?${queryParams.toString()}` : '';

    // 4. Send the zip blob to our backend API
    const response = await fetch(`/api/deploy${queryString}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/zip',
      },
      body: zipBlob,
    });

    // Check if the response is JSON (Vite proxy might return HTML 504 if backend is down)
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      const textError = await response.text();
      console.error('Non-JSON response from API:', textError);
      return { 
        success: false, 
        error: 'Backend API is uncreachable. Please ensure you run "npm start" (which starts the deployment server) instead of just "npm run dev".',
        details: 'Proxy returned non-JSON response'
      };
    }

    const data = await response.json();

    if (!response.ok) {
      console.error('Deployment failed:', data);
      return { 
        success: false, 
        error: data.error || 'Deployment failed', 
        details: data.details 
      };
    }

    return {
      success: true,
      siteId: data.siteId,
      deployId: data.deployId,
      url: data.url,
      deployUrl: data.deployUrl,
    };
  } catch (err: any) {
    console.error('Error creating deploy package:', err);
    return { success: false, error: 'Failed to connect to the deployment service.', details: err.message };
  }
}
