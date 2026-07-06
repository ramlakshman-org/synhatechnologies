import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface LayoutProps {
  children: ReactNode;
  hideFooter?: boolean;
  noPadding?: boolean;
}

export function Layout({ children, hideFooter = false, noPadding = false }: LayoutProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Skip-to-content — visible on keyboard focus only */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main
        id="main-content"
        key={location.pathname}
        className={`flex-1 animate-page-in ${noPadding ? "" : "pt-[72px] md:pt-[84px]"}`}
      >
        {children}
      </main>

      {!hideFooter && <Footer />}
    </div>
  );
}
