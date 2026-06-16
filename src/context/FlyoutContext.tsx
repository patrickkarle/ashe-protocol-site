/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

export type FlyoutType = 'thesis' | 'arm' | 'attack' | 'adr' | 'receipt';

export interface FlyoutData {
  id: string; // unique layoutId for Framer Motion morphing, e.g. "thesis-0" or "arm-cashe"
  type: FlyoutType;
  title: string;
  subtitle?: string;
  tag?: string;
  badge?: string;
  badgeColor?: string;
  details: React.ReactNode;
}

interface FlyoutContextProps {
  activeFlyout: FlyoutData | null;
  openFlyout: (data: FlyoutData) => void;
  closeFlyout: () => void;
}

const FlyoutContext = createContext<FlyoutContextProps | undefined>(undefined);

export const FlyoutProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeFlyout, setActiveFlyout] = useState<FlyoutData | null>(null);
  const [lastFocusedElement, setLastFocusedElement] = useState<HTMLElement | null>(null);

  const openFlyout = (data: FlyoutData) => {
    // Record current active element to return focus later
    if (document.activeElement instanceof HTMLElement) {
      setLastFocusedElement(document.activeElement);
    }
    setActiveFlyout(data);
  };

  const closeFlyout = () => {
    setActiveFlyout(null);
    // Return focus gracefully after short transition
    setTimeout(() => {
      if (lastFocusedElement) {
        lastFocusedElement.focus();
      }
    }, 150);
  };

  // Capture Escape key to close the modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeFlyout();
      }
    };
    if (activeFlyout) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeFlyout, lastFocusedElement]);

  return (
    <FlyoutContext.Provider value={{ activeFlyout, openFlyout, closeFlyout }}>
      {children}
    </FlyoutContext.Provider>
  );
};

export const useFlyout = () => {
  const context = useContext(FlyoutContext);
  if (!context) {
    throw new Error('useFlyout must be used within a FlyoutProvider');
  }
  return context;
};
