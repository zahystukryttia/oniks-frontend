'use client';

import { usePathname } from 'next/navigation';

import Container from '@/components/Container/Container';
import ChevronLeftIcon from '@/components/icons/ChevronLeftIcon';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import { Link } from '@/lib/i18n/navigation';
import type { TStrapiBlockOptions } from '@/models/section.model';
import type { TNullable } from '@/types/utility.type';
import { cn } from '@/utils/cn.util';

type TShelterItem = { id: number; name: string; slug: string; href: string };

type TActiveShelterTypeNavProps = {
  shelters: TShelterItem[];
  listingHref: string;
  backLabel: string;
  options: TNullable<TStrapiBlockOptions>;
};

const ActiveShelterTypeNav = ({ shelters, listingHref, backLabel, options }: TActiveShelterTypeNavProps) => {
  const pathname = usePathname();
  const currentSlug = pathname.split('/').pop() ?? '';

  return (
    <SectionWrapper options={options}>
      <Container>
        <div className="flex flex-wrap items-center justify-center gap-2.5 md:gap-3">
          <Link
            href={listingHref}
            className="text-text-secondary hover:text-text-primary flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-extralight transition-colors"
          >
            <ChevronLeftIcon />
            {backLabel}
          </Link>

          {shelters.map((shelter) => {
            const isActive = shelter.slug === currentSlug;

            return (
              <Link
                key={shelter.id}
                href={shelter.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'rounded-full px-5 py-2.5 text-[14px] leading-none font-bold transition-opacity',
                  isActive
                    ? 'bg-accent-lemon text-text-primary pointer-events-none'
                    : 'bg-[linear-gradient(135deg,#1a1a1a_0%,#525252_100%)] text-white hover:opacity-80'
                )}
              >
                {shelter.name}
              </Link>
            );
          })}
        </div>
      </Container>
    </SectionWrapper>
  );
};

export default ActiveShelterTypeNav;
