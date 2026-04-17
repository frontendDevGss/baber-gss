import { Link, useRouterState } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const routerState = useRouterState();
  const prevPath = useRef(routerState.location.pathname);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    const currentPath = routerState.location.pathname;
    if (prevPath.current !== currentPath) {
      prevPath.current = currentPath;
      setMenuOpen(false);
    }
  });

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const currentPath = routerState.location.pathname;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled
          ? "bg-card border-b border-border shadow-elevated"
          : "bg-gradient-to-b from-background/80 to-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link
          to="/"
          className="font-display font-bold text-xl md:text-2xl tracking-widest text-foreground transition-smooth hover:text-primary"
          data-ocid="header.logo_link"
          aria-label="Elite Cuts — Home"
        >
          ELITE <span className="gold-text">CUTS</span>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => {
            const isActive = currentPath === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase font-body transition-smooth relative group ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                data-ocid={`header.nav_${link.label.toLowerCase()}`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-4 right-4 h-px transition-smooth ${
                    isActive
                      ? "bg-primary opacity-100"
                      : "bg-primary opacity-0 group-hover:opacity-60"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-3">
          <Link
            to="/booking"
            className="btn-primary hidden md:inline-flex text-xs px-5 py-2.5"
            data-ocid="header.book_now_button"
          >
            Book Now
          </Link>

          {/* Hamburger */}
          <button
            type="button"
            className="md:hidden flex flex-col gap-1.5 p-2 -mr-2 transition-smooth"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            data-ocid="header.hamburger_button"
          >
            <span
              className={`block w-5 h-0.5 bg-foreground transition-smooth origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block w-5 h-0.5 bg-foreground transition-smooth ${menuOpen ? "opacity-0 scale-x-0" : ""}`}
            />
            <span
              className={`block w-5 h-0.5 bg-foreground transition-smooth origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden transition-smooth overflow-hidden ${
          menuOpen
            ? "max-h-screen opacity-100"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
        data-ocid="header.mobile_menu"
      >
        <div className="bg-card border-t border-border px-6 py-6 flex flex-col gap-1">
          {navLinks.map((link) => {
            const isActive = currentPath === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`py-3 text-sm font-semibold tracking-[0.1em] uppercase border-b border-border/50 transition-smooth ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
                data-ocid={`header.mobile_nav_${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            to="/booking"
            className="btn-primary mt-4 text-center"
            data-ocid="header.mobile_book_now_button"
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  );
}
