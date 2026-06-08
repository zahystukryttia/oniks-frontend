import type { ReactNode } from 'react';

type TRootLayoutProps = Readonly<{ children: ReactNode }>;

const RootLayout = ({ children }: TRootLayoutProps) => {
  return children;
};

export default RootLayout;
