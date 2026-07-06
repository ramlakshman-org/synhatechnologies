import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { LogoMark } from "@/components/Logo";

const navItems = [
  { label: "Home",     path: "/" },
  { label: "Services", path: "/services" },
  { label: "Work",     path: "/work" },
  { label: "Blog",     path: "/blog" },
  { label: "About",    path: "/about" },
  { label: "Contact",  path: "/contact" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { setIsMenuOpen(false); }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <>
      {/* Floating island header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-3 md:pt-4">
        <div
          ref={menuRef}
          className="bg-background/92 backdrop-blur-xl border border-separator/70 rounded-2xl shadow-[0_4px_32px_hsl(var(--foreground)/0.05)] overflow-hidden"
        >
          <div className="container-wide">
            <div className="grid grid-cols-[1fr_auto_1fr] items-center h-[60px] md:h-[68px]">

              {/* Logo */}
              <Link
                to="/"
                className="font-display text-base sm:text-lg font-semibold tracking-tight text-foreground hover:opacity-70 transition-opacity duration-300 flex items-center gap-2 min-w-0"
              >
                <LogoMark className="w-8 h-7" />
                <span className="truncate">SYNHA Technologies</span>
              </Link>

              {/* Desktop nav */}
              <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      aria-current={isActive ? "page" : undefined}
                      className={`text-xs font-sans tracking-widest uppercase transition-all duration-300 hover:tracking-[0.2em] whitespace-nowrap relative pb-0.5 ${
                        isActive
                          ? "text-foreground after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-px after:bg-foreground"
                          : "text-foreground/60 hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              {/* Right: theme toggle + hamburger */}
              <div className="flex items-center justify-end gap-1">
                <button
                  onClick={toggleTheme}
                  className="hidden md:flex p-2 text-foreground/50 hover:text-foreground transition-colors duration-300"
                  aria-label={mounted && theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                >
                  {mounted && (theme === "dark" ? <Sun size={16} /> : <Moon size={16} />)}
                </button>

                <div className="md:hidden flex items-center gap-1 shrink-0">
                  <button
                    onClick={toggleTheme}
                    className="p-3 text-foreground/50 hover:text-foreground transition-colors duration-300 w-11 h-11 flex items-center justify-center"
                    aria-label={mounted && theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                  >
                    {mounted && (theme === "dark" ? <Sun size={16} /> : <Moon size={16} />)}
                  </button>

                  {/* Morphing hamburger → X */}
                  <button
                    className="relative -mr-1 w-11 h-11 flex items-center justify-center"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-nav"
                  >
                    <span
                      className="absolute w-5 h-px bg-foreground transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                      style={{
                        transform: isMenuOpen ? "rotate(45deg) translateY(0)" : "translateY(-4px)",
                      }}
                    />
                    <span
                      className="absolute w-5 h-px bg-foreground transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                      style={{
                        transform: isMenuOpen ? "rotate(-45deg) translateY(0)" : "translateY(4px)",
                      }}
                    />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </header>

      {/* Mobile nav — full-screen glass overlay */}
      <div
        id="mobile-nav"
        className={`md:hidden fixed inset-0 z-[998] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{ backgroundColor: "hsl(var(--background) / 0.96)", backdropFilter: "blur(20px)" }}
      >
        <nav aria-label="Mobile navigation" className="container-wide flex flex-col justify-center h-full pb-16 gap-2">
          {navItems.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setIsMenuOpen(false)}
                className={`text-5xl font-display font-bold py-3 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive ? "text-accent" : "text-foreground hover:text-accent"
                }`}
                style={{
                  transitionDelay: isMenuOpen ? `${index * 60}ms` : "0ms",
                  transform: isMenuOpen ? "translateY(0)" : "translateY(32px)",
                  opacity: isMenuOpen ? 1 : 0,
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
