'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useLocale, useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import Button from '@/components/Button/Button';
import SpinnerIcon from '@/components/icons/SpinnerIcon';
import { strapiConfig } from '@/lib/strapi/strapi.config';
import { cn } from '@/utils/cn.util';

import {
  ERROR_MSG_CLASS,
  FORM_FULL_WIDTH_CLASS,
  FORM_GRID_CLASS,
  FORM_REQUIRED_HINT_CLASS,
  INPUT_CLASS,
  INPUT_ERROR_CLASS,
  INPUT_WRAPPER_CLASS,
  LABEL_CLASS,
  LABEL_ERROR_CLASS,
  TEXTAREA_CLASS,
} from './ContactSection.styles';
import type { TContactFormProps } from './ContactSection.types';

const PHONE_RE = /^\+?[\d\s\-()]{10,15}$/;

const buildSchema = (required: string, minPeople: string, phoneFormat: string) =>
  z.object({
    website: z.string().optional(),
    name: z.string().min(1, required),
    company: z.string().optional(),
    objectType: z.string().optional(),
    peopleCount: z
      .string()
      .min(1, required)
      .refine((val) => Number(val) >= 1, minPeople),
    city: z.string().min(1, required),
    phone: z.string().min(1, required).regex(PHONE_RE, phoneFormat),
    message: z.string().optional(),
  });

type TFormValues = z.infer<ReturnType<typeof buildSchema>>;

const ContactForm = ({ submitLabel, successMessage, onSuccess }: TContactFormProps) => {
  const locale = useLocale();
  const t = useTranslations('form');

  const schema = buildSchema(t('errors.required'), t('errors.minPeople'), t('errors.phoneFormat'));

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      website: '',
      name: '',
      company: '',
      objectType: '',
      peopleCount: '',
      city: '',
      phone: '',
      message: '',
    },
  });

  const onSubmit = async (values: TFormValues) => {
    if (values.website) {
      reset();
      toast.success(successMessage || t('success'));
      onSuccess?.();
      return;
    }

    try {
      const res = await fetch(`${strapiConfig.apiUrl}/submissions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-locale': locale,
        },
        body: JSON.stringify({
          website: values.website,
          name: values.name.trim(),
          company: values.company?.trim() || undefined,
          objectType: values.objectType?.trim() || undefined,
          peopleCount: Number(values.peopleCount),
          city: values.city.trim(),
          phone: values.phone.trim(),
          message: values.message?.trim() || undefined,
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      // Mirror the lead into KeyCRM. Failures must not affect the user: Strapi (and its email) already succeeded.
      void fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          phone: values.phone.trim(),
          company: values.company?.trim() || undefined,
          objectType: values.objectType?.trim() || undefined,
          peopleCount: values.peopleCount,
          city: values.city.trim(),
          message: values.message?.trim() || undefined,
        }),
      }).catch(() => {});

      reset();
      toast.success(successMessage || t('success'));
      onSuccess?.();
    } catch {
      toast.error(t('errorGeneral'));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <div aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-0 w-0 overflow-hidden opacity-0">
        <input type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <p className={FORM_REQUIRED_HINT_CLASS}>{t('requiredHint')}</p>

      <div className={cn(FORM_GRID_CLASS, 'mt-5')}>
        <Field
          label={`${t('fields.name')} *`}
          id="name"
          error={errors.name?.message}
          autoComplete="name"
          {...register('name')}
        />
        <Field label={t('fields.company')} id="company" autoComplete="organization" {...register('company')} />
        <Field label={t('fields.objectType')} id="objectType" {...register('objectType')} />
        <Field
          label={`${t('fields.peopleCount')} *`}
          id="peopleCount"
          type="number"
          inputMode="numeric"
          min="1"
          error={errors.peopleCount?.message}
          {...register('peopleCount')}
        />
        <Field
          label={`${t('fields.city')} *`}
          id="city"
          error={errors.city?.message}
          autoComplete="address-level2"
          {...register('city')}
        />
        <Field
          label={`${t('fields.phone')} *`}
          id="phone"
          type="tel"
          error={errors.phone?.message}
          autoComplete="tel"
          {...register('phone')}
        />

        <div className={cn(INPUT_WRAPPER_CLASS, FORM_FULL_WIDTH_CLASS)}>
          <label htmlFor="message" className={LABEL_CLASS}>
            {t('fields.message')}
          </label>
          <textarea id="message" rows={4} className={TEXTAREA_CLASS} {...register('message')} />
        </div>
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? <SpinnerIcon /> : submitLabel}
      </Button>
    </form>
  );
};

type TFieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  id: string;
  error?: string;
};

const Field = ({ label, id, error, className, ...inputProps }: TFieldProps) => (
  <div className={cn(INPUT_WRAPPER_CLASS, className)}>
    <label htmlFor={id} className={cn(LABEL_CLASS, error && LABEL_ERROR_CLASS)}>
      {label}
    </label>
    <input
      id={id}
      name={id}
      className={cn(INPUT_CLASS, error && INPUT_ERROR_CLASS)}
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
      {...inputProps}
    />
    {error && (
      <span id={`${id}-error`} className={ERROR_MSG_CLASS} role="alert">
        {error}
      </span>
    )}
  </div>
);

export default ContactForm;
