import { useMediaQuery } from 'react-responsive';

type TBreakpointValue<T> = [T, T, T];

const useBreakpointValue = <T>(values: TBreakpointValue<T>): T => {
  const isDesktop = useMediaQuery({ minWidth: 1440 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1439.98 });
  const isMobile = useMediaQuery({ maxWidth: 767.98 });

  if (isDesktop) return values[0];
  if (isTablet) return values[1];
  if (isMobile) return values[2];

  return values[2];
};

export { useBreakpointValue };
