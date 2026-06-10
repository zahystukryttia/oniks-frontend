'use client';

import Button from '@/components/Button/Button';
import { BUTTON_SIZE, BUTTON_VARIANT } from '@/components/Button/Button.constants';
import ContactModal from '@/components/ContactModal/ContactModal';
import type { TSharedButton } from '@/models/shared.model';

import type { TSharedCtaButtonProps } from './SharedCtaButton.types';

const isSharedButton = (cta: TSharedCtaButtonProps['cta']): cta is TSharedButton => 'action' in cta;

const SharedCtaButton = ({ cta, variant, size = BUTTON_SIZE.Lg, className }: TSharedCtaButtonProps) => {
  const resolvedVariant = variant ?? cta.variant ?? BUTTON_VARIANT.Primary;
  const action = isSharedButton(cta) ? cta.action : null;

  if (action === 'contact_modal') {
    return (
      <ContactModal>
        <Button variant={resolvedVariant} size={size} className={className}>
          {cta.label}
        </Button>
      </ContactModal>
    );
  }

  return (
    <Button
      href={cta.href ?? undefined}
      variant={resolvedVariant}
      size={size}
      isExternal={cta.isExternal}
      openInNewTab={cta.openInNewTab}
      className={className}
    >
      {cta.label}
    </Button>
  );
};

export default SharedCtaButton;
