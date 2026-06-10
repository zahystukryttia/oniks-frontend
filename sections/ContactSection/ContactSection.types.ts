import type { TStrapiContactSectionBlock } from '@/models/section.model';

type TContactSectionProps = {
  data: TStrapiContactSectionBlock;
};

type TContactFormProps = {
  submitLabel: string;
  successMessage: string;
  onSuccess?: () => void;
};

export type { TContactSectionProps, TContactFormProps };
