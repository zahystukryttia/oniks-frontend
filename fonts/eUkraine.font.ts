import localFont from 'next/font/local';

const eUkraine = localFont({
  src: [
    { path: '../public/fonts/e-Ukraine/e-Ukraine-UltraLight.woff2', weight: '200', style: 'normal' },
    { path: '../public/fonts/e-Ukraine/e-Ukraine-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../public/fonts/e-Ukraine/e-Ukraine-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../public/fonts/e-Ukraine/e-Ukraine-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-e-ukraine',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
  preload: true,
});

const eUkraineHead = localFont({
  src: [
    { path: '../public/fonts/e-Ukraine-Head/e-UkraineHead-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../public/fonts/e-Ukraine-Head/e-UkraineHead-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-e-ukraine-head',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
  preload: true,
});

export { eUkraine, eUkraineHead };
