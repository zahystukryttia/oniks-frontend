import { getLocale, getTranslations } from 'next-intl/server';

import ArrowIcon from '@/components/ArrowIcon/ArrowIcon';
import Button from '@/components/Button/Button';
import Container from '@/components/Container/Container';

const NotFound = async () => {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'notFound' });

  return (
    <main className="flex flex-1 flex-col items-center justify-center pt-40 pb-24 md:pt-50 md:pb-32">
      <Container>
        <div className="flex flex-col items-center gap-6 text-center">
          <span className="text-accent-lemon text-[100px] leading-none font-bold sm:text-[130px] md:text-[160px]">
            {t('code')}
          </span>
          <div className="flex flex-col items-center gap-3 text-center">
            <h1 className="heading-h2 text-text-primary">{t('title')}</h1>
            <p className="text-text-secondary mx-auto max-w-120 text-[15px] leading-[1.6] md:text-[16px]">
              {t('description')}
            </p>
          </div>
          <Button href="/" variant="primary" className="mt-4 gap-3 px-12">
            <ArrowIcon direction="left" />
            {t('backHome')}
          </Button>
        </div>
      </Container>
    </main>
  );
};

export default NotFound;
