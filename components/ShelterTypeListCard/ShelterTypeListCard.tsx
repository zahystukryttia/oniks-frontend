import Image from 'next/image';

import ArrowIcon from '@/components/ArrowIcon/ArrowIcon';
import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import { cn } from '@/utils/cn.util';

import Badge from '../Badge/Badge';
import Button from '../Button/Button';

import {
  BUTTON_CLASS,
  BUTTON_WRAPPER_CLASS,
  CARD_BASE_CLASS,
  CARD_REVERSED_CLASS,
  CLASSIFICATION_CLASS,
  CONTENT_CLASS,
  FEATURED_BADGE_CLASS,
  HEADER_CLASS,
  IMAGE_PLACEHOLDER_CLASS,
  IMAGE_WRAPPER_CLASS,
  NAME_CLASS,
  SHORT_DESCRIPTION_CLASS,
  SPEC_BULLET_CLASS,
  SPEC_ITEM_CLASS,
  SPEC_TEXT_CLASS,
  SPECS_CLASS,
} from './ShelterTypeListCard.styles';
import type { TShelterTypeListCardProps } from './ShelterTypeListCard.types';

const ShelterTypeListCard = ({
  item,
  imagePosition,
  featuredLabel,
  shelterHref,
  buttonLabel,
}: TShelterTypeListCardProps) => {
  const { name, shortDescription, image, shortSpecs, shelterClassification, featured } = item;

  const showBadge = featured && featuredLabel !== null;
  const imageUrl = image ? resolveStrapiMediaUrl(image.url) : null;

  return (
    <article className={cn(CARD_BASE_CLASS, imagePosition === 'right' && CARD_REVERSED_CLASS)}>
      <div className={IMAGE_WRAPPER_CLASS}>
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={image?.alternativeText || name}
            fill
            className="object-cover"
            sizes="(min-width: 1280px) 620px, (min-width: 1024px) 45vw, 100vw"
            draggable={false}
          />
        ) : (
          <div className={IMAGE_PLACEHOLDER_CLASS} />
        )}
      </div>

      <div className={CONTENT_CLASS}>
        <div className={HEADER_CLASS}>
          {showBadge && <span className={FEATURED_BADGE_CLASS}>{featuredLabel}</span>}
          <h3 className={NAME_CLASS}>{name}</h3>
          {shortDescription && <p className={SHORT_DESCRIPTION_CLASS}>{shortDescription}</p>}
        </div>

        {shelterClassification.length > 0 && (
          <div className={CLASSIFICATION_CLASS}>
            {shelterClassification.map((tag, index) => (
              <Badge key={index}>{tag.text}</Badge>
            ))}
          </div>
        )}

        {shortSpecs.length > 0 && (
          <ul className={SPECS_CLASS}>
            {shortSpecs.map((spec, index) => (
              <li key={index} className={SPEC_ITEM_CLASS}>
                <span className={SPEC_BULLET_CLASS} aria-hidden="true" />
                <span className={SPEC_TEXT_CLASS}>{spec.text}</span>
              </li>
            ))}
          </ul>
        )}

        {buttonLabel && (
          <div className={BUTTON_WRAPPER_CLASS}>
            <Button href={shelterHref} variant="primary" className={BUTTON_CLASS}>
              {buttonLabel}
              <ArrowIcon direction="right" />
            </Button>
          </div>
        )}
      </div>
    </article>
  );
};

export default ShelterTypeListCard;
