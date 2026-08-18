/**
 * Client-safe Cloudinary helper.
 * Does not import 'cloudinary' Node SDK, so it is safe to use in Client Components.
 */
export function getOptimizedMediaUrl(url, options = '') {
  if (!url || typeof url !== 'string' || !url.includes('res.cloudinary.com')) return url || '';
  
  // Default optimization flags: format auto and quality auto
  const flags = options ? `f_auto,q_auto,${options}` : 'f_auto,q_auto';
  
  // Safely insert flags right after '/upload/'
  if (url.includes('/image/upload/')) {
    return url.replace('/image/upload/', `/image/upload/${flags}/`);
  }
  if (url.includes('/video/upload/')) {
    return url.replace('/video/upload/', `/video/upload/${flags}/`);
  }
  
  return url;
}
