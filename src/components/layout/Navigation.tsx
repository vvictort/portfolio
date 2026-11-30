import React, { useEffect, useRef, useState } from "react";
import { Plane, Menu, X, ChevronRight } from "lucide-react";
import { cn, scrollSectionIntoView } from "../../utils";
import { motion, AnimatePresence } from "framer-motion";

const MOBILE_MENU_TOGGLE_EVENT = "portfolio:mobile-menu-toggle";

const navLinks = [
  { href: "/#about", label: "About", gate: "A1" },
  { href: "/#journey", label: "Journey", gate: "B2" },
  { href: "/#destinations", label: "Projects", gate: "C3" },
  { href: "/#beyond-code", label: "Beyond Code", gate: "D4" },
  { href: "/contact", label: "Contact", gate: "E5" },
];

export function Navigation() {
  const [activeSection, setActiveSection] = useState("departures");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lockedScrollYRef = useRef(0);
  const pendingSectionIdRef = useRef<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  useEffect(() => {
    if (window.location.pathname.replace(/\/$/, "") === "/contact") {
      setActiveSection("contact");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        // Use a margin to detect the section in the center/top of the viewport
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
      },
    );

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const syncHashScroll = () => {
      const sectionId = window.location.hash.slice(1);
      if (!sectionId) return;

      requestAnimationFrame(() => {
        scrollSectionIntoView(sectionId, "auto");
      });
    };

    syncHashScroll();
    window.addEventListener("hashchange", syncHashScroll);

    return () => window.removeEventListener("hashchange", syncHashScroll);
  }, []);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent(MOBILE_MENU_TOGGLE_EVENT, { detail: { isOpen: isMobileMenuOpen } }));
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    menuRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return closeMenu();
      if (e.key !== "Tab" || !menuRef.current) return;
      // Keep Tab focus inside the open menu.
      const items = menuRef.current.querySelectorAll<HTMLElement>("a, button");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousBodyPosition = body.style.position;
    const previousBodyTop = body.style.top;
    const previousBodyLeft = body.style.left;
    const previousBodyRight = body.style.right;
    const previousBodyWidth = body.style.width;
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktopQuery.matches) setIsMobileMenuOpen(false);
    };
    desktopQuery.addEventListener("change", closeOnDesktop);

    lockedScrollYRef.current = window.scrollY;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${lockedScrollYRef.current}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    return () => {
      desktopQuery.removeEventListener("change", closeOnDesktop);
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      body.style.position = previousBodyPosition;
      body.style.top = previousBodyTop;
      body.style.left = previousBodyLeft;
      body.style.right = previousBodyRight;
      body.style.width = previousBodyWidth;
      window.scrollTo({ top: lockedScrollYRef.current, behavior: "auto" });
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isMobileMenuOpen || !pendingSectionIdRef.current) return;

    const sectionId = pendingSectionIdRef.current;
    pendingSectionIdRef.current = null;

    requestAnimationFrame(() => {
      scrollSectionIntoView(sectionId);
    });
  }, [isMobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const isHome =
      window.location.pathname === "/" ||
      window.location.pathname === "" ||
      window.location.pathname.endsWith("/index.html");

    if (isHome && href.startsWith("/#")) {
      const id = href.split("#")[1];
      const element = document.getElementById(id);
      if (element) {
        e.preventDefault();
        if (isMobileMenuOpen) {
          pendingSectionIdRef.current = id;
          setIsMobileMenuOpen(false);
          return;
        }

        scrollSectionIntoView(id);
      }
    } else {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        data-site-nav
        className="fixed top-0 left-0 right-0 z-50 pt-3 md:pt-4 pointer-events-none">
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex items-center justify-between gap-4">
          <motion.a
            href="/"
            aria-label="Victor Thai, back to top"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="pointer-events-auto rounded-sm border border-white/10 bg-black/55 backdrop-blur-md backdrop-saturate-150 h-12 px-4 flex items-center gap-3 group"
            onClick={(e) => {
              if (window.location.pathname !== "/") return;
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}>
            <Plane className="w-4 h-4 rotate-45 text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300" />
            <span className="font-mono text-sm tracking-[0.14em] text-white">VT</span>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="pointer-events-auto hidden md:flex items-center gap-0.5 p-1 rounded-sm border border-white/10 bg-black/55 backdrop-blur-md backdrop-saturate-150">
            {navLinks.filter((l) => l.label !== "Contact").map((link) => {
              const isActive = activeSection === (link.href === "/contact" ? "contact" : link.href.split("#")[1]);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={cn(
                    "relative h-9 px-4 flex items-center rounded-[3px] font-mono text-xs tracking-[0.14em] uppercase transition-colors",
                    isActive ? "text-black" : "text-zinc-400 hover:text-white hover:bg-white/5",
                  )}>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-zinc-100 rounded-[3px]"
                      transition={{ type: "spring", stiffness: 500, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </motion.div>

          <motion.a
            href="/contact"
            onClick={(e) => handleNavClick(e, "/contact")}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="pointer-events-auto hidden md:flex rounded-sm border border-white/10 bg-black/55 backdrop-blur-md backdrop-saturate-150 h-12 pl-1.5 pr-4 items-center gap-3 group">
            <span className="w-9 h-9 rounded-[3px] bg-primary text-black flex items-center justify-center">
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </span>
            <span className="text-sm font-medium text-white">Get in touch</span>
          </motion.a>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="pointer-events-auto md:hidden text-white w-12 h-12 flex items-center justify-center rounded-sm border border-white/10 bg-black/55 backdrop-blur-md backdrop-saturate-150 hover:bg-white/10 transition-colors active:scale-95">
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-100 bg-black md:hidden overflow-hidden flex flex-col pt-24">

            <div className="flex flex-col px-8 relative z-10 overflow-y-auto scrollbar-hide pb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center justify-between mb-12 pr-20">
                <div className="flex flex-col">
                  <span className="text-xs font-mono text-zinc-400 tracking-[0.14em] uppercase mb-1">
                    TERMINAL 1
                  </span>
                  <span className="text-2xl font-medium tracking-tight text-white">Departures</span>
                </div>
                <div className="hidden sm:block w-12 h-px bg-primary/30" />
              </motion.div>

              <div className="flex flex-col gap-2">
                {navLinks.map((link, i) => {
                  const isActive = activeSection === (link.href === "/contact" ? "contact" : link.href.split("#")[1]);
                  return (
                    <motion.a
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: 0.1 + i * 0.05, duration: 0.5, ease: "easeOut" }}
                      key={link.href}
                      href={link.href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={cn(
                        "group relative flex items-center justify-between p-5 rounded-sm transition-all duration-300 transform-gpu backface-hidden",
                        isActive
                          ? "bg-white/5 text-white border border-white/30"
                          : "bg-white/3 text-zinc-400 border border-white/5 hover:bg-white/5 hover:text-white",
                      )}>
                      <div className="flex flex-col gap-1">
                        <span
                          className={cn(
                            "font-mono text-xs tracking-[0.14em] mb-1",
                            "text-primary",
                          )}>
                          GATE {link.gate}
                        </span>
                        <span className="text-xl font-medium tracking-tight">{link.label}</span>
                      </div>
                      <ChevronRight className={cn("w-4 h-4", isActive ? "text-white" : "text-zinc-500")} />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="absolute top-3 md:top-4 right-5 w-12 h-12 flex items-center justify-center rounded-sm bg-white/5 border border-white/10 text-white active:scale-90 transition-transform">
              <X className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
