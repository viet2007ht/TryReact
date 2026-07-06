/**
 * Utilities for extracting tenant subdomains and constructing backend API requests.
 */

export function getSubdomain(): string | null {
  const hostname = window.location.hostname;

  // Local development case (e.g. localhost)
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return null;
  }

  // Local subdomain case (e.g. admin.localhost)
  if (hostname.endsWith('.localhost')) {
    const sub = hostname.replace('.localhost', '');
    return sub || null;
  }

  // Production domain case (e.g., admin.example.com)
  const parts = hostname.split('.');
  if (parts.length > 2) {
    // Return everything except the last 2 parts (e.g. ['admin', 'example', 'com'] -> 'admin')
    return parts.slice(0, -2).join('.');
  }

  return null;
}

export function getApiUrl(path: string): string {
  const subdomain = getSubdomain();
  const protocol = window.location.protocol;
  const hostname = window.location.hostname;
  
  // Dev mode check
  const isDev = hostname === 'localhost' || hostname.endsWith('.localhost') || hostname === '127.0.0.1';
  
  // Ensure path starts with a slash
  const formattedPath = path.startsWith('/') ? path : `/${path}`;
  
  if (isDev) {
    const backendPort = '5001';
    let baseDomain = 'localhost';
    const subdomainPrefix = subdomain ? `${subdomain}.` : '';
    return `${protocol}//${subdomainPrefix}${baseDomain}:${backendPort}${formattedPath}`;
  } else {
    // In production, we can use relative path '/api/...' if proxying via Netlify redirects,
    // or build a subdomain-specific absolute URL if the API server is hosted separately.
    // We'll support relative path proxying as default, which is standard for Netlify + Express setups.
    return `/api${formattedPath.startsWith('/api') ? formattedPath.substring(4) : formattedPath}`;
  }
}
