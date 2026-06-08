import type { TGalleryBlock } from '@/models/galleryBlock.model';
import type { TStrapiGalleryBlock } from '@/models/section.model';
import type { TNullable } from '@/types/utility.type';

type TResolvedGalleryData = Omit<TStrapiGalleryBlock, 'galleryBlock'> & {
  galleryBlock: TNullable<TGalleryBlock>;
};

type TGallerySectionProps = {
  data: TResolvedGalleryData;
};

type TGallerySectionServerProps = {
  data: TStrapiGalleryBlock;
};

export type { TResolvedGalleryData, TGallerySectionProps, TGallerySectionServerProps };
