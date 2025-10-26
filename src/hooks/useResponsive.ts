import { useState, useEffect } from 'react';
import { Dimensions } from 'react-native';

export type BreakpointType = 'mobile' | 'tablet' | 'desktop';

export interface ResponsiveValues {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  breakpoint: BreakpointType;
  width: number;
  height: number;
}

const BREAKPOINTS = {
  mobile: 768,    // 0-767: mobile
  tablet: 1024,   // 768-1023: tablet
  // 1024+: desktop
};

const getBreakpoint = (width: number): BreakpointType => {
  if (width < BREAKPOINTS.mobile) return 'mobile';
  if (width < BREAKPOINTS.tablet) return 'tablet';
  return 'desktop';
};

export const useResponsive = (): ResponsiveValues => {
  const [dimensions, setDimensions] = useState(() => {
    const { width, height } = Dimensions.get('window');
    const breakpoint = getBreakpoint(width);

    return {
      width,
      height,
      breakpoint,
      isMobile: breakpoint === 'mobile',
      isTablet: breakpoint === 'tablet',
      isDesktop: breakpoint === 'desktop',
    };
  });

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      const { width, height } = window;
      const breakpoint = getBreakpoint(width);

      setDimensions({
        width,
        height,
        breakpoint,
        isMobile: breakpoint === 'mobile',
        isTablet: breakpoint === 'tablet',
        isDesktop: breakpoint === 'desktop',
      });
    });

    return () => subscription?.remove();
  }, []);

  return dimensions;
};
