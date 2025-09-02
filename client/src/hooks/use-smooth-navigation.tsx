import { useEffect } from 'react';
import { useLocation } from 'wouter';

export const useSmoothNavigation = () => {
  const [location] = useLocation();

  useEffect(() => {
    // Smooth scroll to top with gentle animation when location changes
    const smoothScrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    };

    // Small delay to ensure the page content has rendered
    const timeoutId = setTimeout(smoothScrollToTop, 100);

    return () => clearTimeout(timeoutId);
  }, [location]);
};

export const scrollToTop = (smooth = true) => {
  window.scrollTo({
    top: 0,
    behavior: smooth ? 'smooth' : 'auto'
  });
};

// Custom hook for navigation with smooth scroll
export const useNavigateWithScroll = () => {
  const [, setLocation] = useLocation();

  const navigateAndScroll = (path: string) => {
    // Navigate to the path
    setLocation(path);
    // Smooth scroll to top after a brief delay
    setTimeout(() => {
      scrollToTop(true);
    }, 50);
  };

  return navigateAndScroll;
};