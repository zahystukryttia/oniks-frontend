import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Script from 'next/script';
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
      template: `%s | ${global.siteName}`,
    },
  };
};

const LocaleLayout = async ({ children, params }: TLocaleLayoutProps) => {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const global = await getGlobal({ locale });

  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL ?? '';
  const strapiMediaHost = strapiUrl.replace('https://', '').replace('.strapiapp.com', '.media.strapiapp.com');
  const strapiMediaOrigin = strapiMediaHost ? `https://${strapiMediaHost}` : null;

  return (
    <html lang={locale} className={`${eUkraine.variable} ${eUkraineHead.variable} h-full antialiased`}>
      <head>
        {/* Google Tag Manager */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-T5SZMLG9');`}
        </Script>
        {/* End Google Tag Manager */}
        {/* Ringostat */}
        <Script id="ringostat" strategy="afterInteractive">
          {`(function (d,s,u,e,p) {
  p=d.getElementsByTagName(s)[0],e=d.createElement(s),
  e.async=1,e.src=u,p.parentNode.insertBefore(e,p);
})(document,'script','https://script.ringostat.com/v4/ef/eff847a34b715edc4183b01670e482725ac92ebe.js');
var pw=function(){
  if(typeof(ringostatAnalytics)==='undefined'){setTimeout(pw,100);}
  else{ringostatAnalytics.sendHit('pageview');}
};
pw();`}
        </Script>
        {/* End Ringostat */}
        {strapiMediaOrigin && (
          <>
            <link rel="preconnect" href={strapiMediaOrigin} />
            <link rel="dns-prefetch" href={strapiMediaOrigin} />
          </>
        )}
      </head>
      <body className="bg-surface-page text-text-primary flex min-h-full flex-col">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-T5SZMLG9"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <NextTopLoader color="#4d4d4d" height={4} showSpinner={false} />
        <ScrollToTop />
        <NextIntlClientProvider>
          <ContactFormDataProvider value={global.contactForm}>
            <SlugByLocaleProvider initialValue={null}>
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
