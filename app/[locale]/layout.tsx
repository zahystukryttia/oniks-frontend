import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import NextTopLoader from 'nextjs-toploader';
import type { ReactNode } from 'react';
import { Toaster } from 'sonner';

import Footer from '@/components/Footer/Footer';
import Header from '@/components/Header/Header';
import ScrollToTop from '@/components/ScrollToTop/ScrollToTop';
import TopBanner from '@/components/TopBanner/TopBanner';
import { eUkraine, eUkraineHead } from '@/fonts/eUkraine.font';
import { ContactFormDataProvider } from '@/lib/contactForm/ContactFormDataContext';
import { buildSlugByLocale } from '@/lib/i18n/buildSlugByLocale';
import { routing } from '@/lib/i18n/routing';
import { SlugByLocaleProvider } from '@/lib/i18n/SlugByLocaleContext';
import { buildMetadata } from '@/lib/seo/buildMetadata';
import { getGlobal } from '@/lib/strapi/strapi.api';

import '../globals.css';

type TLocaleLayoutProps = Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>;

export const generateMetadata = async ({ params }: TLocaleLayoutProps): Promise<Metadata> => {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  const global = await getGlobal({ locale });

  return {
    metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
    ...buildMetadata({
      seo: null,
      fallbackSeo: global.defaultSeo,
      fallbackOgImage: global.defaultOgImage,
      favicon: global.favicon,
      locale,
    }),
    title: {
      default: global.defaultSeo?.metaTitle ?? `${global.siteName}`,
      template: `%s — ${global.siteName}`,
    },
  };
};

const LocaleLayout = async ({ children, params }: TLocaleLayoutProps) => {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const [global, headersList] = await Promise.all([getGlobal({ locale }), headers()]);
  const pathname = headersList.get('x-pathname') ?? '/';
  const slugByLocale = await buildSlugByLocale(pathname, locale, routing.locales);

  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL ?? '';
  const strapiMediaHost = strapiUrl.replace('https://', '').replace('.strapiapp.com', '.media.strapiapp.com');
  const strapiMediaOrigin = strapiMediaHost ? `https://${strapiMediaHost}` : null;

  return (
    <html lang={locale} className={`${eUkraine.variable} ${eUkraineHead.variable} h-full antialiased`}>
      <head>
        {strapiMediaOrigin && (
          <>
            <link rel="preconnect" href={strapiMediaOrigin} />
            <link rel="dns-prefetch" href={strapiMediaOrigin} />
          </>
        )}
      </head>
      <body className="bg-surface-page text-text-primary flex min-h-full flex-col">
        <NextTopLoader color="#4d4d4d" height={4} showSpinner={false} />
        <ScrollToTop />
        <NextIntlClientProvider>
          <ContactFormDataProvider value={global.contactForm}>
            <SlugByLocaleProvider initialValue={slugByLocale}>
              <TopBanner locale={locale} />
              {}
              <div className="relative flex flex-1 flex-col">
                <Header locale={locale} />
                {children}
                <Footer locale={locale} />
              </div>
            </SlugByLocaleProvider>
            <Toaster position="top-right" richColors closeButton />
          </ContactFormDataProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export const generateStaticParams = () => {
  return routing.locales.map((locale) => ({ locale }));
};

export default LocaleLayout;
