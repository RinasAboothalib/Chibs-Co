import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { CreationsCatalog } from '../components/CreationsCatalog';
import { GallerySection } from '../components/GallerySection';
import { IMAGES } from '../data/chibiData';

interface GalleryPageProps {
  onNavigateHome: () => void;
  onNavigateCustomization: () => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigateHome, onNavigateCustomization }) => {
  return (
    <div className="bg-[#FAF7F2]/90 min-h-screen">
      <PageHeader
        badge="Visual Archive"
        title="The Gallery of Little Stories"
        description="Every photograph represents a story captured in wood: milestones celebrated, weddings immortalized, and furry companions rendered with love."
        currentPage="Gallery"
        onNavigateHome={onNavigateHome}
        bgImage={IMAGES.familyPortrait}
      />

      <CreationsCatalog onNavigateCustomization={onNavigateCustomization} />

      {/* Gallery Section with Matching Equal Sized Images */}
      <GallerySection />
    </div>
  );
};
