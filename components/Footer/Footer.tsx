import Image from 'next/image';
import { Fragment } from 'react';

import Container from '@/components/Container/Container';
import Logo from '@/components/Logo/Logo';
import { getGlobal } from '@/lib/strapi/strapi.api';
import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import { cn } from '@/utils/cn.util';

import {
  BOTTOM_ROW_CLASS,
  BRAND_COLUMN_CLASS,
  BRAND_DESCRIPTION_CLASS,
  CONTACTS_COLUMN_CLASS,
  CONTACTS_LIST_CLASS,
  CONTACTS_TITLE_CLASS,
  CONTACT_LINK_CLASS,
  CONTACT_TEXT_CLASS,
  INNER_CLASS,
  LEGAL_LINK_CLASS,
  LEGAL_LIST_CLASS,
  NAV_LINK_CLASS,
  NAV_TITLE_CLASS,
  NAV_TITLE_LINK_CLASS,
  ROOT_CLASS,
  SOCIAL_ROW_CLASS,
  TOP_GRID_CLASS,
} from './Footer.styles';
import type { TFooterProps } from './Footer.types';
import FooterLink from './FooterLink';

const SOCIAL_ICON_FALLBACK_SIZE = 18;

const Footer = async ({ locale }: TFooterProps) => {
  const global = await getGlobal({ locale });
  const footer = global.footer;

  const brandLogo = footer?.logoOverride ?? global.logo;
  const description = footer?.description ?? null;
  const columns = footer?.columns ?? [];
  const copyright = footer?.copyright ?? null;
  const legalLinks = footer?.legalLinks ?? [];
  const contacts = footer?.contactsOverride ?? global.contacts;
  const contactsColumnTitle = footer?.contactsColumnTitle ?? null;
  const socialsColumnTitle = footer?.socialsColumnTitle ?? null;
  const socials = global.socials.filter((social) => social.isActive);

  const hasNavColumns = columns.length > 0;
  const hasContacts =
    contacts !== null &&
    (contacts.phones.length > 0 || contacts.emails.length > 0 || contacts.address || contacts.hours);
  const hasSocials = socials.length > 0;
  const hasBottomRow = copyright !== null || legalLinks.length > 0;

  return (
    <footer className={ROOT_CLASS}>
      <Container size="headerFooter">
        <div className={INNER_CLASS}>
          <div className={TOP_GRID_CLASS}>
            <div className={BRAND_COLUMN_CLASS}>
              <Logo brandLogo={brandLogo} />
              {description && <p className={BRAND_DESCRIPTION_CLASS}>{description}</p>}
            </div>

            <div className="flex flex-col justify-center gap-8 md:flex-row lg:flex-wrap 2xl:gap-27.5">
              {hasNavColumns && (
                <div className="flex flex-col items-center gap-8 md:flex-row md:items-start 2xl:gap-27.5">
                  {columns.map((column) => (
                    <div key={column.id} className="flex flex-col items-center gap-4 md:items-start">
                      <h3 className={NAV_TITLE_CLASS}>
                        {column.titleHref ? (
                          <FooterLink href={column.titleHref} className={NAV_TITLE_LINK_CLASS}>
                            {column.title}
                          </FooterLink>
                        ) : (
                          column.title
                        )}
                      </h3>
                      <ul className="grid grid-flow-col grid-rows-2 gap-x-10 gap-y-4 text-center md:items-start md:text-start">
                        {column.items.map((item) => (
                          <li key={item.id}>
                            <FooterLink
                              href={item.href}
                              className={NAV_LINK_CLASS}
                              target={item.isExternal ? '_blank' : undefined}
                              rel={item.isExternal ? 'noopener noreferrer' : undefined}
                            >
                              {item.label}
                            </FooterLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {hasContacts && (
                <div className={CONTACTS_COLUMN_CLASS}>
                  {contactsColumnTitle && (
                    <h3 className={CONTACTS_TITLE_CLASS}>
                      {footer?.contactsColumnTitleHref ? (
                        <FooterLink href={footer.contactsColumnTitleHref} className={NAV_TITLE_LINK_CLASS}>
                          {contactsColumnTitle}
                        </FooterLink>
                      ) : (
                        contactsColumnTitle
                      )}
                    </h3>
                  )}
                  <ul className={CONTACTS_LIST_CLASS}>
                    {contacts!.phones.map((phone) => (
                      <li key={phone.id}>
                        <a href={`tel:${phone.value}`} className={CONTACT_LINK_CLASS}>
                          {phone.label}
                        </a>
                      </li>
                    ))}
                    {contacts!.emails.map((email) => (
                      <li key={email.id}>
                        <a href={`mailto:${email.value}`} className={CONTACT_LINK_CLASS}>
                          {email.value}
                        </a>
                      </li>
                    ))}
                    {contacts!.address && <li className={CONTACT_TEXT_CLASS}>{contacts!.address}</li>}
                    {contacts!.hours && <li className={CONTACT_TEXT_CLASS}>{contacts!.hours}</li>}
                  </ul>
                </div>
              )}
            </div>
            {hasSocials && (
              <div className="flex max-w-52.5 flex-col items-center gap-4 lg:items-start">
                {socialsColumnTitle && <h3 className={CONTACTS_TITLE_CLASS}>{socialsColumnTitle}</h3>}
                <ul className={SOCIAL_ROW_CLASS}>
                  {socials.map((social) => (
                    <li key={social.id}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className="focus-visible:outline-accent-lemon transition-opacity hover:opacity-70"
                      >
                        {social.icon?.url && (
                          <Image
                            src={resolveStrapiMediaUrl(social.icon.url)!}
                            alt=""
                            width={social.icon.width ?? SOCIAL_ICON_FALLBACK_SIZE}
                            height={social.icon.height ?? SOCIAL_ICON_FALLBACK_SIZE}
                            className="size-6"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {hasBottomRow && (
            <div className={cn(BOTTOM_ROW_CLASS, legalLinks.length > 0 ? 'md:justify-between' : 'md:justify-center')}>
              {copyright && (
                <p className={cn('text-center', legalLinks.length > 0 && 'md:text-left')}>
                  &copy; {new Date().getFullYear()} {copyright}
                </p>
              )}
              {legalLinks.length > 0 && (
                <ul className={LEGAL_LIST_CLASS}>
                  {legalLinks.map((link, index) => (
                    <Fragment key={link.id}>
                      {index > 0 && (
                        <li aria-hidden="true" className="hidden size-1.5 shrink-0 rounded-full bg-current lg:block" />
                      )}
                      <li>
                        <FooterLink
                          href={link.href}
                          className={LEGAL_LINK_CLASS}
                          target={link.isExternal ? '_blank' : undefined}
                          rel={link.isExternal ? 'noopener noreferrer' : undefined}
                        >
                          {link.label}
                        </FooterLink>
                      </li>
                    </Fragment>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
