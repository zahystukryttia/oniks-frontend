'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import Button from '@/components/Button/Button';
import LocaleSwitcher from '@/components/LocaleSwitcher/LocaleSwitcher';
import { Link } from '@/lib/i18n/navigation';
import { cn } from '@/utils/cn.util';

import {
  CONTACTS_LIST_CLASS,
  CONTACT_LINK_CLASS,
  CONTENT_CLASS,
  CTA_WRAPPER_CLASS,
  DIVIDER_CLASS,
  HEADER_ROW_CLASS,
  NAV_GROUP_LABEL_CLASS,
  NAV_ITEM_CLASS,
  NAV_LINK_CLASS,
  NAV_LIST_CLASS,
  NAV_SUBLINK_CLASS,
  OVERLAY_CLASS,
  TRIGGER_CLASS,
} from './HeaderMobileMenu.styles';
import type { THeaderMobileMenuProps } from './HeaderMobileMenu.types';

const OVERLAY_VARIANTS = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const PANEL_VARIANTS = {
  hidden: { x: '100%' },
  visible: { x: 0 },
};

const PANEL_TRANSITION = { type: 'tween', ease: 'easeInOut', duration: 0.3 } as const;
const OVERLAY_TRANSITION = { duration: 0.25 } as const;

const HeaderMobileMenu = ({ className, contacts, cta, items, menuLabel }: THeaderMobileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = () => {
    setIsOpen(false);
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger className={cn(TRIGGER_CLASS, className)} aria-label="Open menu">
        <p className="text-[16px] font-medium">{menuLabel}</p>
        <HamburgerIcon />
      </Dialog.Trigger>

      <AnimatePresence>
        {isOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className={OVERLAY_CLASS}
                variants={OVERLAY_VARIANTS}
                initial="hidden"
                animate="visible"
                exit="hidden"
                transition={OVERLAY_TRANSITION}
              />
            </Dialog.Overlay>

            <Dialog.Content asChild forceMount>
              <motion.div
                className={CONTENT_CLASS}
                variants={PANEL_VARIANTS}
                initial="hidden"
                animate="visible"
                exit="hidden"
                transition={PANEL_TRANSITION}
              >
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <Dialog.Description className="sr-only">Site navigation</Dialog.Description>

                <div className={HEADER_ROW_CLASS}>
                  <LocaleSwitcher />
                  <Dialog.Close className={TRIGGER_CLASS} aria-label="Close menu">
                    <CloseIcon />
                  </Dialog.Close>
                </div>

                {items.length > 0 && (
                  <nav>
                    <ul className={NAV_LIST_CLASS}>
                      {items.map((item) => (
                        <li key={item.id} className={NAV_ITEM_CLASS}>
                          <Link
                            href={item.href}
                            className={NAV_LINK_CLASS}
                            target={item.isExternal ? '_blank' : undefined}
                            rel={item.isExternal ? 'noopener noreferrer' : undefined}
                            onClick={handleNavigate}
                          >
                            {item.label}
                          </Link>
                          {item.children.length > 0 && (
                            <ul className="flex flex-col gap-5">
                              {item.children.map((child) => (
                                <li key={child.id}>
                                  <Link
                                    href={child.href}
                                    className={NAV_SUBLINK_CLASS}
                                    target={child.isExternal ? '_blank' : undefined}
                                    rel={child.isExternal ? 'noopener noreferrer' : undefined}
                                    onClick={handleNavigate}
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}

                <div className="mt-auto">
                  {cta && (
                    <div className={CTA_WRAPPER_CLASS}>
                      <Button
                        href={cta.href}
                        variant={cta.variant}
                        isExternal={cta.isExternal}
                        openInNewTab={cta.openInNewTab}
                      >
                        {cta.label}
                      </Button>
                    </div>
                  )}

                  {contacts && (
                    <>
                      <div className={DIVIDER_CLASS} />
                      <ContactsBlock contacts={contacts} groupLabelClassName={NAV_GROUP_LABEL_CLASS} />
                    </>
                  )}
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
};

type TContactsBlockProps = {
  contacts: NonNullable<THeaderMobileMenuProps['contacts']>;
  groupLabelClassName: string;
};

const ContactsBlock = ({ contacts, groupLabelClassName }: TContactsBlockProps) => {
  const t = useTranslations('common');
  const hasPhones = contacts.phones.length > 0;
  const hasEmails = contacts.emails.length > 0;

  if (!hasPhones && !hasEmails) {
    return null;
  }

  return (
    <div className="flex flex-col">
      <span className={groupLabelClassName}>{t('contact')}</span>
      <ul className={CONTACTS_LIST_CLASS}>
        {contacts.phones.map((phone) => (
          <li key={phone.id}>
            <a href={`tel:${phone.value}`} className={CONTACT_LINK_CLASS}>
              {phone.value}
            </a>
          </li>
        ))}
        {contacts.emails.map((email) => (
          <li key={email.id}>
            <a href={`mailto:${email.value}`} className={CONTACT_LINK_CLASS}>
              {email.value}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

const HamburgerIcon = () => (
  <svg width="37" height="25" viewBox="0 0 37 25" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M34.3428 20.8389C35.8103 20.839 37 21.7345 37 22.8389C37 23.9433 35.8103 24.8387 34.3428 24.8389H2.65723C1.18969 24.8387 0 23.9433 0 22.8389C4.38149e-05 21.7345 1.18971 20.839 2.65723 20.8389H34.3428ZM23.5049 10.4229C24.9404 10.4229 26.1045 11.3183 26.1045 12.4229C26.1045 13.5274 24.9404 14.4229 23.5049 14.4229H2.63574C1.20025 14.4229 0.0361328 13.5274 0.0361328 12.4229C0.0361332 11.3183 1.20025 10.4229 2.63574 10.4229H23.5049ZM32.0781 10.5889C33.0909 10.5891 33.9121 11.41 33.9121 12.4229C33.9121 13.4357 33.0909 14.2566 32.0781 14.2568C31.0651 14.2568 30.2441 13.4359 30.2441 12.4229C30.2441 11.4099 31.0651 10.5889 32.0781 10.5889ZM34.3428 0C35.8103 0.000169575 37 0.895903 37 2C36.9997 3.1039 35.8101 3.99885 34.3428 3.99902H2.65723V4C1.18977 3.99983 0.000136026 3.10499 0 2.00098C0 0.89688 1.18969 0.00114664 2.65723 0.000976562L34.3428 0Z"
      fill="#2A2A2A"
    />
  </svg>
);

const CloseIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export default HeaderMobileMenu;
