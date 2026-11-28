/**
 * Base URL for product photography. Images are served from the brand's
 * existing media library until they are migrated to `public/assets`
 * (see `npm run assets:sync`).
 */
export const MEDIA_BASE = 'https://v7-benefits.com/wp-content/uploads';

export const media = (path: string) => `${MEDIA_BASE}/${path}`;
