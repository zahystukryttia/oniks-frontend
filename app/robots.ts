import type { MetadataRoute } from 'next';

// Blog search/filter/pagination generate an unbounded number of query-string URLs
// (?q=, ?tag=, ?page=). Letting crawlers walk them wastes crawl budget and, more
// importantly, multiplies Strapi Data Cache misses (each unique combination is a
// separate cache key → a separate upstream request). None of these URLs need to be
// indexed, so we keep bots off any query-string URL while allowing the clean paths.
const robots = (): MetadataRoute.Robots => ({
  rules: {
    userAgent: '*',
    allow: '/',
    disallow: '/*?',
  },
});

export default robots;
