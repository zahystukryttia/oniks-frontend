const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? 'http://localhost:1337';
const STRAPI_API_PATH = '/api';

const strapiConfig = {
  url: STRAPI_URL,
  apiPath: STRAPI_API_PATH,
  apiUrl: `${STRAPI_URL}${STRAPI_API_PATH}`,
} as const;

export { strapiConfig };
