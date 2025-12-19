import { useEffect } from 'react';
import { updateSEO, SEOData } from '../utils/seo';

export const useSEO = (seoData: SEOData) => {
  useEffect(() => {
    updateSEO(seoData);
    
    // Cleanup function to reset title when component unmounts
    return () => {
      document.title = 'Beauvais Magazine - Premium Fashion & Lifestyle';
    };
  }, [seoData]);
};