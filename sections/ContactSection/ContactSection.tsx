import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';

import Container from '@/components/Container/Container';
import Reveal from '@/components/Motion/Reveal';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import { getGlobal } from '@/lib/strapi/strapi.api';
import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import type { TStrapiContactCard, TStrapiContactFacility, TStrapiContactSectionBlock } from '@/models/section.model';
import type { TStrapiContacts } from '@/models/shared.model';
import type { TStrapiSocialLink } from '@/models/social.model';

import ContactForm from './ContactForm';
import {
  FORM_COLUMN_CLASS,
  FORM_DESCRIPTION_CLASS,
  FORM_HEADER_CLASS,
  FORM_TITLE_CLASS,
  INFO_COLUMN_CLASS,
  INFO_GROUP_CLASS,
  INFO_GROUP_TITLE_CLASS,
  INFO_ITEM_CLASS,
  INFO_ITEM_DOT_CLASS,
  INFO_LINK_CLASS,
  LEGAL_CARD_BODY_CLASS,
  LEGAL_CARD_CLASS,
  LEGAL_CARD_META_CLASS,
  LEGAL_CARD_TITLE_CLASS,
  INFO_LIST_CLASS,
  ROOT_CLASS,
  SOCIAL_LINK_CLASS,
  SOCIALS_ROW_CLASS,
} from './ContactSection.styles';
import type { TContactSectionProps } from './ContactSection.types';

const ContactSection = async ({ data }: TContactSectionProps) => {
  const { phonesLabel, emailLabel, facilitiesLabel, facilities, socialsLabel, contactCard, options } = data;

  const locale = await getLocale();
  const t = await getTranslations('common');
  const global = await getGlobal({ locale });

  const contacts = global.contacts;
  const socials = global.socials;
  const contactForm = global.contactForm;

  return (
    <SectionWrapper options={options}>
      <Container>
        <div className={ROOT_CLASS}>
          {}
          <Reveal className={INFO_COLUMN_CLASS} amount={0}>
            {contacts && (
              <ContactsBlock
                contacts={contacts}
                phonesLabel={phonesLabel ?? t('phone')}
                emailLabel={emailLabel ?? 'E-mail'}
              />
            )}
            {facilities && facilities.length > 0 && facilitiesLabel && (
              <FacilitiesBlock facilities={facilities} label={facilitiesLabel} />
            )}
            {contactCard && <ContactCardBlock card={contactCard} />}
            {socials.length > 0 && <SocialsBlock socials={socials} label={socialsLabel ?? "Зв'яжіться з нами"} />}
          </Reveal>

          {}
          <Reveal className={FORM_COLUMN_CLASS} amount={0}>
            {(contactForm?.title || contactForm?.description) && (
              <header className={FORM_HEADER_CLASS}>
                {contactForm.title && <h2 className={FORM_TITLE_CLASS}>{contactForm.title}</h2>}
                {contactForm.description && <p className={FORM_DESCRIPTION_CLASS}>{contactForm.description}</p>}
              </header>
            )}
            <ContactForm
              submitLabel={contactForm?.submitLabel ?? t('learnMore')}
              successMessage={contactForm?.successMessage ?? ''}
            />
          </Reveal>
        </div>
      </Container>
    </SectionWrapper>
  );
};

type TContactsBlockProps = {
  contacts: TStrapiContacts;
  phonesLabel: string;
  emailLabel: string;
};

const ContactsBlock = ({ contacts, phonesLabel, emailLabel }: TContactsBlockProps) => {
  const hasPhones = contacts.phones.length > 0;
  const hasEmails = contacts.emails.length > 0;

  return (
    <>
      {hasPhones && (
        <div className={INFO_GROUP_CLASS}>
          <h3 className={INFO_GROUP_TITLE_CLASS}>{phonesLabel}</h3>
          <ul className={INFO_LIST_CLASS}>
            {contacts.phones.map((phone) => (
              <li key={phone.id} className={INFO_ITEM_CLASS}>
                <span className={INFO_ITEM_DOT_CLASS} aria-hidden="true" />
                <a href={`tel:${phone.value}`} className={INFO_LINK_CLASS}>
                  {phone.label ?? phone.value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {hasEmails && (
        <div className={INFO_GROUP_CLASS}>
          <h3 className={INFO_GROUP_TITLE_CLASS}>{emailLabel}</h3>
          <ul className={INFO_LIST_CLASS}>
            {contacts.emails.map((email) => (
              <li key={email.id} className={INFO_ITEM_CLASS}>
                <span className={INFO_ITEM_DOT_CLASS} aria-hidden="true" />
                <a href={`mailto:${email.value}`} className={INFO_LINK_CLASS}>
                  {email.value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

type TFacilitiesBlockProps = {
  facilities: TStrapiContactFacility[];
  label: string;
};

const FacilitiesBlock = ({ facilities, label }: TFacilitiesBlockProps) => (
  <div className={INFO_GROUP_CLASS}>
    <h3 className={INFO_GROUP_TITLE_CLASS}>{label}</h3>
    <ul className={INFO_LIST_CLASS}>
      {facilities.map((facility) => (
        <li key={facility.id} className={INFO_ITEM_CLASS}>
          <span className={INFO_ITEM_DOT_CLASS} aria-hidden="true" />
          {facility.location}
        </li>
      ))}
    </ul>
  </div>
);

type TContactCardBlockProps = {
  card: TStrapiContactCard;
};

const ContactCardBlock = ({ card }: TContactCardBlockProps) => {
  if (!card.title && !card.badge && !card.description) {
    return null;
  }

  return (
    <div className={LEGAL_CARD_CLASS}>
      {card.title && <p className={LEGAL_CARD_TITLE_CLASS}>{card.title}</p>}
      {card.badge && <p className={LEGAL_CARD_META_CLASS}>{card.badge}</p>}
      {card.description && <p className={LEGAL_CARD_BODY_CLASS}>{card.description}</p>}
    </div>
  );
};

type TSocialsBlockProps = {
  socials: TStrapiSocialLink[];
  label: string;
};

const SocialsBlock = ({ socials, label }: TSocialsBlockProps) => (
  <div className={INFO_GROUP_CLASS}>
    <h3 className={INFO_GROUP_TITLE_CLASS}>{label}</h3>
    <ul className={SOCIALS_ROW_CLASS}>
      {socials.map((social) => (
        <li key={social.id}>
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className={SOCIAL_LINK_CLASS}
            aria-label={social.name}
          >
            {social.icon?.url && (
              <Image src={resolveStrapiMediaUrl(social.icon.url)!} alt="" width={30} height={30} aria-hidden="true" />
            )}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default ContactSection;
