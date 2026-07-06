import { useEffect } from "react";
import { useLocation } from "react-router-dom";

interface GoogleAnalyticsProps {
  measurementId: string;
}

/**
 * Google Analytics 4 (GA4) Integration
 * Add your GA4 Measurement ID to enable tracking
 * 
 * Usage in App.tsx:
 * <GoogleAnalytics measurementId="G-XXXXXXXXXX" />
 */
export const GoogleAnalytics = ({ measurementId }: GoogleAnalyticsProps) => {
  const location = useLocation();

  useEffect(() => {
    if (!measurementId || measurementId === "G-XXXXXXXXXX") {
      console.warn("GoogleAnalytics: No valid measurement ID provided");
      return;
    }

    // Load gtag script
    const script = document.createElement("script");
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    script.async = true;
    document.head.appendChild(script);

    // Initialize gtag
    window.dataLayer = window.dataLayer || [];
    function gtag(...args: any[]) {
      window.dataLayer.push(args);
    }
    gtag("js", new Date());
    gtag("config", measurementId, {
      page_path: location.pathname + location.search,
      send_page_view: false, // We'll send it manually on route change
    });

    // Attach gtag to window for TypeScript
    (window as any).gtag = gtag;

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector(
        `script[src*="${measurementId}"]`
      );
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [measurementId]);

  // Track page views on route change
  useEffect(() => {
    if (typeof (window as any).gtag === "function") {
      (window as any).gtag("config", measurementId, {
        page_path: location.pathname + location.search,
      });
    }
  }, [location, measurementId]);

  return null;
};

// Type declaration for window.dataLayer
declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
  }
}
