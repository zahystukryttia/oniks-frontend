import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Fragment } from 'react';

import Button from '@/components/Button/Button';
import { BUTTON_SIZE, BUTTON_VARIANT } from '@/components/Button/Button.constants';
import { BUTTON_ON_DARK_PRIMARY_CLASS, BUTTON_ON_DARK_SECONDARY_CLASS } from '@/components/Button/Button.styles';
import Container from '@/components/Container/Container';
import EmailIcon from '@/components/icons/EmailIcon';
import PhoneIcon from '@/components/icons/PhoneIcon';
import Reveal from '@/components/Motion/Reveal';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import type { TStrapiContacts } from '@/models/shared.model';
import { cn } from '@/utils/cn.util';

import { DEFAULT_BACKGROUND_HEIGHT, DEFAULT_BACKGROUND_WIDTH } from './CtaBannerSection.constants';
import {
  BACKGROUND_IMAGE_CLASS,
  BACKGROUND_OVERLAY_CLASS,
  BACKGROUND_WRAPPER_CLASS,
  BANNER_CLASS,
  BANNER_ON_DARK_CLASS,
  CONTACT_CONTENT_CLASS,
  CONTACT_EMAIL_VALUES_CLASS,
  CONTACT_ICON_WRAPPER_CLASS,
  CONTACT_ITEM_CLASS,
  CONTACT_LABEL_CLASS,
  CONTACT_SEPARATOR_CLASS,
  CONTACT_VALUES_CLASS,
  CONTACTS_ROW_CLASS,
  CONTENT_CLASS,
  CONTENT_HEADER_CLASS,
  CTA_BUTTON_LAYOUT_CLASS,
  CTA_GROUP_CLASS,
  SUBTITLE_CLASS,
  TITLE_CLASS,
} from './CtaBannerSection.styles';
import type { TCtaBannerSectionProps } from './CtaBannerSection.types';

const CtaBannerSection = async ({ data }: TCtaBannerSectionProps) => {
  const t = await getTranslations('common');

  const { ctaBlock, options } = data;

  const title = data.title ?? ctaBlock?.title ?? null;
  const subtitle = data.subtitle ?? ctaBlock?.subtitle ?? null;
  const primaryCta = data.primaryCta ?? ctaBlock?.primaryCta ?? null;
  const secondaryCta = data.secondaryCta ?? ctaBlock?.secondaryCta ?? null;
  const backgroundImage = data.backgroundImage ?? ctaBlock?.backgroundImage ?? null;
  const contacts = ctaBlock?.contacts ?? null;

  const hasCtas = primaryCta !== null || secondaryCta !== null;
  const hasContacts = contacts !== null && (contacts.phones.length > 0 || contacts.emails.length > 0);
  const hasContent = title !== null || subtitle !== null || hasCtas || hasContacts;

  if (!hasContent) {
    return null;
  }

  const hasBackgroundImage = backgroundImage !== null;
  const isOnDarkSurface = hasBackgroundImage || options?.backgroundVariant === 'dark';

  return (
    <SectionWrapper options={options}>
      <Container>
        <Reveal className={cn(BANNER_CLASS, isOnDarkSurface && BANNER_ON_DARK_CLASS)}>
          {hasBackgroundImage && (
            <>
              <div className={BACKGROUND_WRAPPER_CLASS}>
                <Image
                  src={resolveStrapiMediaUrl(backgroundImage.url)!}
                  alt={backgroundImage.alternativeText ?? ''}
                  width={backgroundImage.width ?? DEFAULT_BACKGROUND_WIDTH}
                  height={backgroundImage.height ?? DEFAULT_BACKGROUND_HEIGHT}
                  className={BACKGROUND_IMAGE_CLASS}
                  sizes="(min-width: 1024px) 1024px, 100vw"
                />
              </div>
              <div className={BACKGROUND_OVERLAY_CLASS} aria-hidden="true" />
            </>
          )}

          <div className={CONTENT_CLASS}>
            <header className={CONTENT_HEADER_CLASS}>
              {title && <h2 className={TITLE_CLASS}>{title}</h2>}
              {subtitle && <p className={SUBTITLE_CLASS}>{subtitle}</p>}
            </header>
            {hasCtas && (
              <div className={CTA_GROUP_CLASS}>
                {primaryCta && (
                  <Button
                    href={primaryCta.href}
                    size={BUTTON_SIZE.Lg}
                    variant={primaryCta.variant ?? BUTTON_VARIANT.Primary}
                    isExternal={primaryCta.isExternal}
                    openInNewTab={primaryCta.openInNewTab}
                    className={cn(CTA_BUTTON_LAYOUT_CLASS, isOnDarkSurface && BUTTON_ON_DARK_PRIMARY_CLASS)}
                  >
                    {primaryCta.label}
                  </Button>
                )}
                {secondaryCta && (
                  <Button
                    href={secondaryCta.href}
                    size={BUTTON_SIZE.Lg}
                    variant={secondaryCta.variant ?? BUTTON_VARIANT.Secondary}
                    isExternal={secondaryCta.isExternal}
                    openInNewTab={secondaryCta.openInNewTab}
                    className={cn(CTA_BUTTON_LAYOUT_CLASS, isOnDarkSurface && BUTTON_ON_DARK_SECONDARY_CLASS)}
                  >
                    {secondaryCta.label}
                  </Button>
                )}
              </div>
            )}
            {hasContacts && <ContactsRow contacts={contacts!} phoneLabel={t('phone')} emailLabel={t('email')} />}
          </div>
        </Reveal>
      </Container>
    </SectionWrapper>
  );
};

type TContactsRowProps = {
  contacts: TStrapiContacts;
  phoneLabel: string;
  emailLabel: string;
};

const ContactsRow = ({ contacts, phoneLabel, emailLabel }: TContactsRowProps) => {
  const hasPhones = contacts.phones.length > 0;
  const hasEmails = contacts.emails.length > 0;

  return (
    <div className={CONTACTS_ROW_CLASS}>
      {hasPhones && (
        <div className={CONTACT_ITEM_CLASS}>
          <span className={CONTACT_ICON_WRAPPER_CLASS}>
            <PhoneIcon />
          </span>
          <div className={CONTACT_CONTENT_CLASS}>
            <p className={CONTACT_LABEL_CLASS}>{phoneLabel}</p>
            <div className={CONTACT_VALUES_CLASS}>
              {contacts.phones.map((phone, index) => (
                <Fragment key={phone.id}>
                  {index > 0 && <span aria-hidden="true" className={CONTACT_SEPARATOR_CLASS} />}
                  <a href={`tel:${phone.value}`}>{phone.label}</a>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      )}
      {hasEmails && (
        <div className={CONTACT_ITEM_CLASS}>
          <span className={CONTACT_ICON_WRAPPER_CLASS}>
            <EmailIcon />
          </span>
          <div className={CONTACT_CONTENT_CLASS}>
            <p className={CONTACT_LABEL_CLASS}>{emailLabel}</p>
            <div className={CONTACT_EMAIL_VALUES_CLASS}>
              {contacts.emails.map((email) => (
                <a key={email.id} href={`mailto:${email.value}`}>
                  {email.value}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CtaBannerSection;
