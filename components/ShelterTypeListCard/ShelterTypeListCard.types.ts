import type { TShelterTypeCard } from '@/models/shelterType.model';

type TShelterTypeListCardProps = {
  item: TShelterTypeCard;
  imagePosition: 'left' | 'right';
  featuredLabel: string | null;
  shelterHref: string;
  buttonLabel: string | null;
};

export type { TShelterTypeListCardProps };
