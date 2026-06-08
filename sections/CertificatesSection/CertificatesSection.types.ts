import type { TStrapiCertificatesBlock, TStrapiCertificateItem } from '@/models/section.model';

type TCertificatesSectionProps = {
  data: TStrapiCertificatesBlock;
};

type TCertificateCardProps = {
  item: TStrapiCertificateItem;
  buttonLabel: string;
};

export type { TCertificatesSectionProps, TCertificateCardProps };
