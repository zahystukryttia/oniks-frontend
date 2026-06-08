import Image from 'next/image';

import ArrowIcon from '@/components/ArrowIcon/ArrowIcon';
import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';

import Badge from '../Badge/Badge';
import Button from '../Button/Button';

import {
  BUTTON_CLASS,
  CARD_CLASS,
  CLASSIFICATION_CLASS,
  IMAGE_CLASS,
  IMAGE_PLACEHOLDER_CLASS,
  IMAGE_WRAPPER_CLASS,
  NAME_CLASS,
  SHORT_DESCRIPTION_CLASS,
  SPEC_BULLET_CLASS,
  SPEC_ITEM_CLASS,
  SPEC_TEXT_CLASS,
  SPECS_CLASS,
} from './ShelterTypeCard.styles';
import type { TShelterTypeCardProps } from './ShelterTypeCard.types';

const ShelterTypeCard = ({ item, shelterHref, buttonLabel }: TShelterTypeCardProps) => {
  const { name, shortDescription, image, shortSpecs, shelterClassification } = item;

  return (
    <article className={CARD_CLASS}>
      {image ? (
        <div className={IMAGE_WRAPPER_CLASS}>
          <Image
            src={resolveStrapiMediaUrl(image.url)!}
            alt={image.alternativeText ?? ''}
            width={image.width ?? 436}
            height={image.height ?? 300}
            className={IMAGE_CLASS}
            aria-hidden="true"
            draggable={false}
          />
        </div>
      ) : (
        <div className={IMAGE_PLACEHOLDER_CLASS} />
      )}
      <div>
        <h3 className={NAME_CLASS}>{name}</h3>
        {shortDescription && <p className={SHORT_DESCRIPTION_CLASS}>{shortDescription}</p>}
      </div>
      {shelterClassification.length > 0 && (
        <div className={CLASSIFICATION_CLASS}>
          {shelterClassification.map((classItem, index) => (
            <Badge key={index}>{classItem.text}</Badge>
          ))}
        </div>
      )}
      {shortSpecs.length > 0 && (
        <ul className={SPECS_CLASS}>
          {shortSpecs.map((specItem, index) => (
            <li key={index} className={SPEC_ITEM_CLASS}>
              <span className={SPEC_BULLET_CLASS} />
              <span className={SPEC_TEXT_CLASS}>{specItem.text}</span>
            </li>
          ))}
        </ul>
      )}
      {buttonLabel && (
        <Button href={shelterHref} variant="secondary" className={BUTTON_CLASS}>
          {buttonLabel}
          <ArrowIcon direction="right" />
        </Button>
      )}
    </article>
  );
};

export default ShelterTypeCard;
