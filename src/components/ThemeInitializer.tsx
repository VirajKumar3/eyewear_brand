'use client';

import { useEffect } from 'react';

const ThemeInitializer = () => {
  useEffect(() => {
    // 1. Browser Detector
    const html = document.querySelector('html');
    if (html) {
      const userAgent = navigator.userAgent.toLowerCase();
      if (userAgent.indexOf('opera') > -1 || userAgent.indexOf('opr') > -1) html.classList.add('opera');
      if (userAgent.indexOf('mobile') > -1) html.classList.add('mobile');
      if (userAgent.indexOf('firefox') > -1) html.classList.add('firefox');
      if (userAgent.indexOf('safari') > -1 && userAgent.indexOf('chrome') === -1) html.classList.add('safari');
      if (userAgent.indexOf('iphone') > -1) html.classList.add('iphone');
      if (userAgent.indexOf('ipad') > -1) html.classList.add('ipad');
      if (userAgent.indexOf('msie') > -1 || userAgent.indexOf('trident') > -1) html.classList.add('ie');
      if (userAgent.indexOf('edge') > -1) html.classList.add('edge');
      if (userAgent.indexOf('chrome') > -1) html.classList.add('chrome');
      if (navigator.platform.toUpperCase().indexOf('MAC') >= 0) html.classList.add('osx');
      if (navigator.platform.toUpperCase().indexOf('WIN') >= 0) html.classList.add('windows');
    }

    // 2. Scroll To Top Logic (Anchor handling)
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('[data-anchor] > a, [data-scroll-to]');
      if (anchor) {
        const href = anchor.getAttribute('href') || anchor.getAttribute('data-scroll-to');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const el = document.querySelector(href);
          if (el) {
            const offset = parseInt(anchor.getAttribute('data-offset-top') || '100');
            window.scroll({
              top: el.getBoundingClientRect().top + window.pageYOffset - offset,
              behavior: 'smooth'
            });
            window.location.hash = href;
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    // 3. Feather Icons
    if ((window as any).feather) {
      (window as any).feather.replace();
    }

    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return null;
};

export default ThemeInitializer;
