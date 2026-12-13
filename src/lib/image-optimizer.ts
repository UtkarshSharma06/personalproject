
/**
 * Optimizes image URLs by appending transformation parameters.
 * Prefers ImageKit for transformations if available, as it works on Supabase Free Plan.
 */
const IMAGEKIT_URL_ENDPOINT = import.meta.env.VITE_IMAGEKIT_URL_ENDPOINT || 'https://ik.imagekit.io/italostudy';

/**
 * Optimizes image URLs by appending transformation parameters.
 * 
 * @param url The original image URL
 * @param width The desired width
 * @param height The desired height (optional)
 * @param quality The image quality (0-100, default 80)
 * @returns The optimized URL
 */
export function getOptimizedImageUrl(url: string | null | undefined, width: number = 800, height?: number, quality: number = 80): string {
    if (!url) return '';
    const trimmed = url.trim();
    if (!trimmed) return '';

    // 0. Handle Cloudinary URLs (serve compressed AVIF/WebP + responsive width instead of multi-MB originals)
    const uploadMarker = '/image/upload/';
    if (trimmed.includes('res.cloudinary.com') && trimmed.includes(uploadMarker)) {
        const idx = trimmed.indexOf(uploadMarker);
        const prefix = trimmed.slice(0, idx + uploadMarker.length);
        const rest = trimmed.slice(idx + uploadMarker.length);
        const firstSeg = rest.split('/')[0] || '';
        const hasTransform = firstSeg.includes(',') || /^(f_|q_|w_|h_|c_|dpr_|e_|ar_|g_)/.test(firstSeg);
        if (hasTransform) return trimmed;
        const clampedW = Math.max(80, Math.min(2000, Math.round(width)));
        return `${prefix}f_auto,q_auto:good,w_${clampedW},c_limit/${rest}`;
    }

    // 1. Handle ImageKit URLs directly
    if (trimmed.includes('ik.imagekit.io')) {
        const separator = trimmed.includes('?') ? '&' : '?';
        let transform = `tr=w-${width},q-${quality}`;
        if (height) transform += `,h-${height}`;

        // Robust slash normalization: replace double slashes (except after protocol)
        const optimized = `${trimmed}${separator}${transform}`;
        return optimized.replace(/([^:]\/)\/+/g, "$1");
    }

    // 2. Handle Supabase URLs by routing through ImageKit Proxy (Free Plan Friendly)
    if (trimmed.includes('supabase.co/storage/v1/object/public')) {
        const path = trimmed.split('/object/public/')[1];
        if (path) {
            const cleanPath = path.split('?')[0];
            let transform = `tr:w-${width},q-${quality}`;
            if (height) transform += `,h-${height}`;

            // Normalize endpoint and path, and remove the incorrect '/supabase/' segment
            const base = IMAGEKIT_URL_ENDPOINT.replace(/\/$/, '');
            const result = `${base}/${cleanPath}?${transform}`;
            return result.replace(/([^:]\/)\/+/g, "$1");
        }

        // Fallback to Supabase Native Render if Proxy fails
        const separator = trimmed.includes('?') ? '&' : '?';
        let params = `width=${width}&quality=${quality}&format=origin`;
        if (height) params += `&height=${height}`;
        const nativeUrl = trimmed.replace('/object/public/', '/render/image/public/') + separator + params;
        return nativeUrl.replace(/([^:]\/)\/+/g, "$1");
    }

    return trimmed;
}

export function buildResponsiveSrcSet(url: string | null | undefined, widths: number[] = [360, 600]): string | undefined {
    if (!url || !url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) {
        return undefined;
    }
    return widths.map((w) => `${getOptimizedImageUrl(url, w)} ${w}w`).join(', ');
}
