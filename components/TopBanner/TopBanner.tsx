import { getGlobal } from '@/lib/strapi/strapi.api';

import { ICON_CLASS, LINK_CLASS, ROOT_CLASS } from './TopBanner.styles';
import type { TTopBannerProps } from './TopBanner.types';

const TopBanner = async ({ locale }: TTopBannerProps) => {
  const global = await getGlobal({ locale });
  const { topBanner } = global;

  if (!topBanner) return null;

  const { phone } = topBanner;

  return (
    <div className={ROOT_CLASS}>
      <a href={`tel:${phone.value}`} className={LINK_CLASS}>
        <PhoneIcon className={ICON_CLASS} />
        {phone.label ?? phone.value}
      </a>
    </div>
  );
};

const PhoneIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M10 0C15.5228 3.43603e-07 20 4.47715 20 10C20 15.5228 15.5228 20 10 20C4.47715 20 3.43615e-07 15.5228 0 10C0 4.47715 4.47715 0 10 0ZM7.36979 4.88151C6.04789 3.73067 1.92469 6.86031 7.44921 12.3867L7.61588 12.5534C13.1379 18.0777 16.2689 13.9557 15.1185 12.6328L13.6432 11.4063C12.7084 10.4715 11.0469 12.5588 11.0182 12.5937C10.8873 12.7242 9.83543 11.8844 8.97527 11.0247C8.11509 10.165 7.27584 9.11265 7.40625 8.98177C7.44141 8.95332 9.52907 7.29208 8.59375 6.35677L7.36979 4.88151Z"
      fill="currentColor"
    />
  </svg>
);

export default TopBanner;
