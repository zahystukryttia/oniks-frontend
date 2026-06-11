import { getLocale } from 'next-intl/server';

import { getGlobal, getShelterTypes } from '@/lib/strapi/strapi.api';
import type { TStrapiBlockOptions } from '@/models/section.model';
import type { TNullable } from '@/types/utility.type';

import ActiveShelterTypeNav from './ActiveShelterTypeNav';

type TShelterTypeNavProps = {
  backLabel?: string;
  options: TNullable<TStrapiBlockOptions>;
};

const ShelterTypeNav = async ({ backLabel = 'Всі укриття', options }: TShelterTypeNavProps) => {
  const locale = await getLocale();
  const [shelters, global] = await Promise.all([getShelterTypes({ locale }), getGlobal({ locale })]);

  if (shelters.length === 0) return null;

  const shelterListingSlug = global.shelterListingSlug;
  const listingHref = shelterListingSlug ? `/${shelterListingSlug}` : '/';

  const shelterItems = shelters.map((s) => ({
    id: s.id,
    name: s.name,
    slug: s.slug,
    href: shelterListingSlug ? `/${shelterListingSlug}/${s.slug}` : `/${s.slug}`,
  }));

  return (
    <ActiveShelterTypeNav shelters={shelterItems} listingHref={listingHref} backLabel={backLabel} options={options} />
  );
};

export default ShelterTypeNav;
