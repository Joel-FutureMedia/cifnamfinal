import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // If there's a hash, scroll to that element
    if (hash) {
      // Function to scroll to hash element
      const scrollToHash = () => {
        const element = document.querySelector(hash);
        if (element) {
          const headerOffset = 144; // Account for fixed header (h-20 = 80px + top bar ~64px)
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            left: 0,
            behavior: 'smooth'
          });
          return true;
        }
        return false;
      };

      // Try immediately (in case we're already on the page)
      if (scrollToHash()) {
        return;
      }

      // Wait for the page to render, then scroll to the hash element
      // Use multiple attempts with increasing delays to handle async content
      const timers: NodeJS.Timeout[] = [];
      
      [100, 300, 500].forEach((delay) => {
        const timer = setTimeout(() => {
          if (scrollToHash()) {
            // Clear remaining timers if successful
            timers.forEach(t => clearTimeout(t));
          }
        }, delay);
        timers.push(timer);
      });

      return () => {
        timers.forEach(timer => clearTimeout(timer));
      };
    } else {
      // No hash, scroll to top
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
      });
      
      // Also ensure scroll position is reset after a brief delay
      // This handles cases where content loads asynchronously
      const timer = setTimeout(() => {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'instant'
        });
      }, 0);

      return () => clearTimeout(timer);
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
