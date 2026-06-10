'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { useState } from 'react';

import CloseIcon from '@/components/icons/CloseIcon';
import { useContactFormData } from '@/lib/contactForm/ContactFormDataContext';
import ContactForm from '@/sections/ContactSection/ContactForm';

import {
  CLOSE_BTN_CLASS,
  CONTENT_CLASS,
  DESCRIPTION_CLASS,
  DIALOG_INNER_CLASS,
  OVERLAY_CLASS,
  TITLE_CLASS,
} from './ContactModal.styles';
import type { TContactModalProps } from './ContactModal.types';

const ContactModal = ({ children }: TContactModalProps) => {
  const [open, setOpen] = useState(false);
  const formData = useContactFormData();

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className={OVERLAY_CLASS} />

        <Dialog.Content onPointerDownOutside={(e) => e.preventDefault()} className={CONTENT_CLASS}>
          <div className={DIALOG_INNER_CLASS}>
            <Dialog.Close className={CLOSE_BTN_CLASS} aria-label="Close">
              <CloseIcon size={21} />
            </Dialog.Close>

            <Dialog.Title className={formData?.title ? TITLE_CLASS : 'sr-only'}>
              {formData?.title ?? 'Contact form'}
            </Dialog.Title>
            {formData?.description && (
              <Dialog.Description className={DESCRIPTION_CLASS}>{formData.description}</Dialog.Description>
            )}

            <ContactForm
              submitLabel={formData?.submitLabel ?? ''}
              successMessage={formData?.successMessage ?? ''}
              onSuccess={() => setOpen(false)}
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ContactModal;
