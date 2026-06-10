'use client';

import { createContext, useContext, type ReactNode } from 'react';

import type { TStrapiContactFormData } from '@/models/global.model';
import type { TNullable } from '@/types/utility.type';

type TContactFormDataValue = TNullable<TStrapiContactFormData>;

const ContactFormDataContext = createContext<TContactFormDataValue>(null);

type TContactFormDataProviderProps = {
  value: TContactFormDataValue;
  children: ReactNode;
};

const ContactFormDataProvider = ({ value, children }: TContactFormDataProviderProps) => (
  <ContactFormDataContext.Provider value={value}>{children}</ContactFormDataContext.Provider>
);

const useContactFormData = () => useContext(ContactFormDataContext);

export { ContactFormDataProvider, useContactFormData };
