import type { ReactNode } from 'react';

import ShelterTypeNav from '@/components/ShelterTypeNav/ShelterTypeNav';
import type { TPageBlock } from '@/models/section.model';

import AboutSection from './AboutSection/AboutSection';
import CalloutSection from './CalloutSection/CalloutSection';
import CertificatesSection from './CertificatesSection/CertificatesSection';
import ContactSection from './ContactSection/ContactSection';
import CtaBannerSection from './CtaBannerSection/CtaBannerSection';
import FeaturesSection from './FeaturesSection/FeaturesSection';
import GallerySectionServer from './GallerySection/GallerySectionServer';
import HeroSection from './HeroSection/HeroSection';
import MedallionFeaturesSection from './MedallionFeaturesSection/MedallionFeaturesSection';
import ProjectsSection from './ProjectsSection/ProjectsSection';
import ProseSection from './ProseSection/ProseSection';
import RichTextSection from './RichTextSection/RichTextSection';
import ShelterComparisonSection from './ShelterComparisonSection/ShelterComparisonSection';
import ShelterTypesSection from './ShelterTypesSection/ShelterTypesSection';
import SplitTextSection from './SplitTextSection/SplitTextSection';
import UkraineMapSection from './UkraineMapSection/UkraineMapSection';
import VideoSection from './VideoSection/VideoSection';

const renderBlock = (block: TPageBlock): ReactNode => {
  const key = `${block.__component}-${block.id}`;

  switch (block.__component) {
    case 'sections.hero':
      return <HeroSection key={key} data={block} />;

    case 'sections.about':
      return <AboutSection key={key} data={block} />;

    case 'sections.prose':
      return <ProseSection key={key} data={block} />;

    case 'sections.rich-text':
      return <RichTextSection key={key} data={block} />;

    case 'sections.split-text':
      return <SplitTextSection key={key} data={block} />;

    case 'sections.video':
      return <VideoSection key={key} data={block} />;

    case 'sections.certificates':
      return <CertificatesSection key={key} data={block} />;

    case 'sections.features':
      return <FeaturesSection key={key} data={block} />;

    case 'sections.medallion-features':
      return <MedallionFeaturesSection key={key} data={block} />;

    case 'sections.shelter-types':
      return <ShelterTypesSection key={key} data={block} />;

    case 'sections.ukraine-map':
      return <UkraineMapSection key={key} data={block} />;

    case 'sections.callout':
      return <CalloutSection key={key} data={block} />;

    case 'sections.cta-banner':
      return <CtaBannerSection key={key} data={block} />;

    case 'sections.projects':
      return <ProjectsSection key={key} data={block} />;

    case 'sections.gallery':
      return <GallerySectionServer key={key} data={block} />;

    case 'sections.shelter-comparison':
      return <ShelterComparisonSection key={key} data={block} />;

    case 'sections.contact-section':
      return <ContactSection key={key} data={block} />;

    case 'sections.shelter-nav':
      return <ShelterTypeNav key={key} backLabel={block.backLabel ?? undefined} options={block.options} />;

    default: {
      const _exhaustive: never = block;
      return null;
    }
  }
};

export { renderBlock };
