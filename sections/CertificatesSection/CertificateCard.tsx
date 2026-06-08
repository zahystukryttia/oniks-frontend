import Image from 'next/image';

import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';

import {
  CARD_BODY_CLASS,
  CARD_BUTTON_CLASS,
  CARD_BUTTON_WRAPPER_CLASS,
  CARD_CLASS,
  CARD_DESCRIPTION_CLASS,
  CARD_ICON_CLASS,
  CARD_ICON_WRAPPER_CLASS,
  CARD_TITLE_CLASS,
} from './CertificatesSection.styles';
import type { TCertificateCardProps } from './CertificatesSection.types';

const DEFAULT_ICON_DIMENSION = 40;

const CertificateCard = ({ item, buttonLabel }: TCertificateCardProps) => {
  const { icon, title, description, file } = item;
  const fileUrl = file?.url ? resolveStrapiMediaUrl(file.url) : null;

  return (
    <article className={CARD_CLASS}>
      {icon && (
        <div className={CARD_ICON_WRAPPER_CLASS}>
          <Image
            src={resolveStrapiMediaUrl(icon.url)!}
            alt=""
            width={icon.width ?? DEFAULT_ICON_DIMENSION}
            height={icon.height ?? DEFAULT_ICON_DIMENSION}
            className={CARD_ICON_CLASS}
            aria-hidden="true"
          />
        </div>
      )}

      <div className={CARD_BODY_CLASS}>
        <h3 className={CARD_TITLE_CLASS}>{title}</h3>
        {description && <p className={CARD_DESCRIPTION_CLASS}>{description}</p>}

        {fileUrl && (
          <div className={CARD_BUTTON_WRAPPER_CLASS}>
            <a href={fileUrl} target="_blank" rel="noopener noreferrer" className={CARD_BUTTON_CLASS}>
              {buttonLabel}
            </a>
          </div>
        )}
      </div>
    </article>
  );
};

export default CertificateCard;
