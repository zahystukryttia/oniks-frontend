'use client';

import * as NavigationMenu from '@radix-ui/react-navigation-menu';

import { Link, usePathname } from '@/lib/i18n/navigation';
import { useSlugByLocale } from '@/lib/i18n/SlugByLocaleContext';
import type { TStrapiNavItem } from '@/models/global.model';
import { cn } from '@/utils/cn.util';

import {
  CONTENT_CARD_CLASS,
  CONTENT_CLASS,
  CONTENT_LIST_CLASS,
  LINK_ACTIVE_CLASS,
  LINK_CLASS,
  LIST_CLASS,
  ROOT_CLASS,
  SUBLINK_CLASS,
  TRIGGER_CHEVRON_CLASS,
  TRIGGER_CLASS,
} from './HeaderNav.styles';
import type { THeaderNavProps } from './HeaderNav.types';

const HeaderNav = ({ className, items }: THeaderNavProps) => {
  return (
    <NavigationMenu.Root className={cn(ROOT_CLASS, className)} delayDuration={100} skipDelayDuration={800}>
      <NavigationMenu.List className={LIST_CLASS}>
        {items.map((item) => (
          <NavItem key={item.id} item={item} />
        ))}
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
};

type TNavItemProps = { item: TStrapiNavItem };

const useIsNavItemActive = (itemHref: string) => {
  const pathname = usePathname();
  const slugByLocale = useSlugByLocale();

  const isDirectMatch = pathname === itemHref || pathname.startsWith(`${itemHref}/`);
  if (isDirectMatch) return true;

  if (!slugByLocale) return false;

  const slugValues = Object.values(slugByLocale).map((path) => path.split('/')[0]);
  const hrefTopSlug = itemHref.split('/').filter(Boolean)[0] ?? '';
  const pathnameTopSlug = pathname.split('/').filter(Boolean)[0] ?? '';

  return (
    hrefTopSlug !== '' &&
    pathnameTopSlug !== '' &&
    slugValues.includes(hrefTopSlug) &&
    slugValues.includes(pathnameTopSlug)
  );
};

const NavItem = ({ item }: TNavItemProps) => {
  const isActive = useIsNavItemActive(item.href);
  const hasChildren = item.children.length > 0;

  if (hasChildren) {
    return (
      <NavigationMenu.Item className="relative">
        {}
        <NavigationMenu.Trigger asChild>
          <Link
            href={item.href}
            className={cn(TRIGGER_CLASS, 'cursor-pointer', isActive && LINK_ACTIVE_CLASS)}
            target={item.isExternal ? '_blank' : undefined}
            rel={item.isExternal ? 'noopener noreferrer' : undefined}
          >
            {item.label}
            <ChevronDownIcon className={TRIGGER_CHEVRON_CLASS} />
          </Link>
        </NavigationMenu.Trigger>
        <NavigationMenu.Content className={CONTENT_CLASS}>
          {}
          <div className={CONTENT_CARD_CLASS}>
            <ul className={CONTENT_LIST_CLASS}>
              {item.children.map((child) => (
                <li key={child.id}>
                  <NavigationMenu.Link asChild>
                    <Link
                      href={child.href}
                      className={SUBLINK_CLASS}
                      target={child.isExternal ? '_blank' : undefined}
                      rel={child.isExternal ? 'noopener noreferrer' : undefined}
                    >
                      {child.label}
                    </Link>
                  </NavigationMenu.Link>
                </li>
              ))}
            </ul>
          </div>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
    );
  }

  return (
    <NavigationMenu.Item>
      <NavigationMenu.Link asChild>
        <Link
          href={item.href}
          className={cn(LINK_CLASS, isActive && LINK_ACTIVE_CLASS)}
          target={item.isExternal ? '_blank' : undefined}
          rel={item.isExternal ? 'noopener noreferrer' : undefined}
        >
          {item.label}
        </Link>
      </NavigationMenu.Link>
    </NavigationMenu.Item>
  );
};

type TIconProps = { className?: string };

const ChevronDownIcon = ({ className }: TIconProps) => (
  <svg
    className={className}
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default HeaderNav;
