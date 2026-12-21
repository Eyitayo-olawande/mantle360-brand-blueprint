import { Link, useHydrated } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { capabilities } from "@/content/capabilities";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const navLink = "inline-flex min-h-11 items-center whitespace-nowrap text-[0.92rem] font-medium text-foreground/80 transition-colors hover:text-foreground";

export function SiteHeader() {
  const hydrated = useHydrated();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);
  const platformRef = useRef<HTMLDivElement>(null);
  const platformButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!platformOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPlatformOpen(false);
        platformButton.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (platformRef.current && !platformRef.current.contains(e.target as Node)) setPlatformOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [platformOpen]);

  const close = () => {
    setMenuOpen(false);
    setPlatformOpen(false);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || menuOpen ? "border-border bg-background/95 backdrop-blur-md" : "border-transparent bg-background",
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to content
      </a>
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4 xl:gap-6">
        <Link to="/" aria-label="Mantle360 home" className="flex shrink-0 items-center" onClick={close}>
          <Logo tone="light" eager className="h-8 w-auto xl:h-9" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-8">
          <div ref={platformRef} className="relative" onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPlatformOpen(false);
          }}>
            <button
              type="button"
              ref={platformButton}
              aria-expanded={platformOpen}
              aria-controls="platform-menu"
              onClick={() => setPlatformOpen((o) => !o)}
              className={cn(navLink, "inline-flex items-center gap-1.5")}
            >
              Platform <ChevronDown aria-hidden className={cn("size-3.5 transition-transform", platformOpen && "rotate-180")} />
            </button>
            {platformOpen ? (
              <div id="platform-menu" className="absolute left-1/2 top-full mt-5 w-[min(46rem,90vw)] -translate-x-1/2 border border-border bg-card p-2 shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--navy)_35%,transparent)]">
                <div className="grid grid-cols-[1fr_1.6fr]">
                  <Link to="/platform" onClick={close} className="flex flex-col justify-between bg-navy p-6 text-navy-foreground">
                    <span className="text-label text-copper-bright">The platform</span>
                    <span className="mt-10 text-xl font-semibold leading-tight tracking-tight">One connected platform. Six organizational capabilities.</span>
                    <span className="mt-4 text-sm text-navy-foreground/70">Overview →</span>
                  </Link>
                  <ul className="grid grid-cols-2">
                    {capabilities.map((c) => (
                      <li key={c.id}>
                        <Link
                          to="/platform/$capability"
                          params={{ capability: c.id }}
                          onClick={close}
                          className="block p-4 transition-colors hover:bg-mist"
                        >
                          <span className="text-label text-copper-ink">{c.index}</span>
                          <span className="mt-1 block font-semibold">{c.name}</span>
                          <span className="mt-1 block text-sm leading-snug text-muted-foreground">{c.short}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
          </div>
          <Link to="/solutions" className={navLink} activeProps={{ className: "text-foreground" }}>Solutions</Link>
          <Link to="/resources" className={navLink}>Resources</Link>
          <Link to="/about" className={navLink}>About</Link>
        </nav>

        <div className="hidden shrink-0 items-center gap-4 whitespace-nowrap lg:flex xl:gap-5">
          <Link to="/readiness" className={navLink}>Assess readiness</Link>
          <Link to="/demo" className="inline-flex h-11 items-center whitespace-nowrap bg-primary px-4 text-[0.92rem] xl:px-5 font-semibold text-primary-foreground transition-colors hover:bg-navy">
            Book a Demonstration
          </Link>
        </div>

        <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <Dialog.Trigger asChild><button
          type="button"
          disabled={!hydrated}
          className="inline-flex size-11 items-center justify-center lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X aria-hidden /> : <Menu aria-hidden />}
        </button></Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-navy/30 lg:hidden" />
          <Dialog.Content id="mobile-menu" aria-describedby={undefined} className="fixed inset-x-0 bottom-0 top-[4.5rem] z-50 overflow-y-auto bg-background lg:hidden">
            <Dialog.Title className="sr-only">Mantle360 navigation</Dialog.Title>
            <Dialog.Close aria-label="Close menu" className="absolute right-4 top-4 inline-flex size-11 items-center justify-center text-navy"><X aria-hidden /></Dialog.Close>
            <nav aria-label="Mobile" className="container-site flex flex-col py-6">
              <p className="text-label text-muted-foreground">Platform</p>
              <Link to="/platform" onClick={close} className="mt-3 border-b border-border py-3 text-2xl font-semibold tracking-tight">Overview</Link>
              {capabilities.map((c) => (
                <Link key={c.id} to="/platform/$capability" params={{ capability: c.id }} onClick={close} className="flex items-baseline gap-4 border-b border-border py-3 text-xl font-semibold tracking-tight">
                  <span className="text-label text-copper-ink">{c.index}</span>{c.name}
                </Link>
              ))}
              <div className="mt-8 flex flex-col">
                {([
                  ["/solutions", "Solutions"], ["/resources", "Resources"], ["/about", "About"], ["/readiness", "Assess readiness"],
                ] as const).map(([to, label]) => <Link key={to} to={to} onClick={close} className="border-b border-border py-3 text-xl font-semibold tracking-tight">{label}</Link>)}
              </div>
              <Link to="/demo" onClick={close} className="mt-8 inline-flex min-h-14 items-center justify-center bg-primary font-semibold text-primary-foreground">Book a Demonstration</Link>
            </nav>
          </Dialog.Content>
        </Dialog.Portal>
        </Dialog.Root>
      </div>

    </header>
  );
}
