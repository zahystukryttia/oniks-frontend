import { getTranslations } from 'next-intl/server';

import Button from '@/components/Button/Button';
import Container from '@/components/Container/Container';
import LocaleSwitcher from '@/components/LocaleSwitcher/LocaleSwitcher';
import Logo from '@/components/Logo/Logo';
import { getGlobal } from '@/lib/strapi/strapi.api';

import { BUTTON_SIZE } from '../Button/Button.constants';

import {
  ACTIONS_CLASS,
  CTA_DESKTOP_CLASS,
  DESKTOP_NAV_CLASS,
  INNER_CLASS,
  MOBILE_TRIGGER_VISIBILITY,
  ROOT_CLASS,
} from './Header.styles';
import type { THeaderProps } from './Header.types';
import HeaderMobileMenu from './HeaderMobileMenu/HeaderMobileMenu';
import HeaderNav from './HeaderNav/HeaderNav';

const Header = async ({ locale }: THeaderProps) => {
  const global = await getGlobal({ locale });
  const header = global.header;

  const brandLogo = header?.logoOverride ?? global.logo;
  const navItems = header?.items ?? [];
  const cta = header?.cta ?? null;

  const t = await getTranslations('common');

  return (
    <header className={ROOT_CLASS}>
      <Container size="headerFooter">
        <div className={INNER_CLASS}>
          <Logo brandLogo={brandLogo} priority />

          <div className="flex items-center justify-center gap-5">
            {navItems.length > 0 && <HeaderNav className={DESKTOP_NAV_CLASS} items={navItems} />}

            <div className={ACTIONS_CLASS}>
              <LocaleSwitcher className="hidden xl:inline-flex" />
              {cta && (
                <Button
                  href={cta.href}
                  size={BUTTON_SIZE.Md}
                  variant={cta.variant}
                  isExternal={cta.isExternal}
                  openInNewTab={cta.openInNewTab}
                  className={CTA_DESKTOP_CLASS}
                >
                  {cta.label}
                </Button>
              )}
              <HeaderMobileMenu
                className={MOBILE_TRIGGER_VISIBILITY}
                items={navItems}
                cta={cta}
                contacts={global.contacts}
                menuLabel={t('menu')}
              />
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Header;
