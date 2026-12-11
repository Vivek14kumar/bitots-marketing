"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import BookDemoLink from "@/components/booking/BookDemoLink";
import Logo from "@/components/ui/Logo";
import { iconFor } from "@/lib/moduleIcons";
import { navMenu, primaryPhone, siteConfig, whatsappLink } from "@/lib/siteConfig";
import { btn, cn } from "@/lib/ui";

const isCurrent = (pathname, href) => !href.includes("#") && pathname === href;
const menuIsCurrent = (pathname, menu) => menu.items.some((i) => isCurrent(pathname, i.href));

/** Desktop dropdown: opens on click or hover, closes on Escape, outside click, or focus leaving. */
function NavDropdown({ menu, pathname, open, setOpenId }) {
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const leaveTimer = useRef(null);
  const panelId = `nav-menu-${menu.id}`;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpenId(null);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpenId(null);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, setOpenId]);

  useEffect(() => () => clearTimeout(leaveTimer.current), []);

  const onPointerEnter = (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(leaveTimer.current);
    setOpenId(menu.id);
  };
  const onPointerLeave = (e) => {
    if (e.pointerType !== "mouse") return;
    leaveTimer.current = setTimeout(() => setOpenId((id) => (id === menu.id ? null : id)), 140);
  };
  const onBlur = (e) => {
    if (!wrapRef.current?.contains(e.relatedTarget)) setOpenId((id) => (id === menu.id ? null : id));
  };

  const current = menuIsCurrent(pathname, menu);

  return (
    <div ref={wrapRef} className="relative" onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave} onBlur={onBlur}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpenId(open ? null : menu.id)}
        className={cn(
          "inline-flex min-h-[44px] items-center gap-1 rounded-md px-3 text-sm font-medium transition-colors",
          open || current ? "text-ink-950" : "text-slate-600 hover:text-ink-950",
          current && "underline decoration-brand-600 decoration-2 underline-offset-8",
        )}
      >
        {menu.label}
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200", open && "rotate-180")} aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-0 z-50 w-[22rem] pt-2"
          >
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_12px_32px_-16px_rgba(1,0,42,0.25)]">
              <ul className="p-1.5">
                {menu.items.map((item, i) => {
                  const here = isCurrent(pathname, item.href);
                  const Icon = iconFor(item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.03 * i, duration: 0.16 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpenId(null)}
                        aria-current={here ? "page" : undefined}
                        className="group flex items-start gap-3 rounded-md px-2.5 py-2.5 hover:bg-surface focus-visible:bg-surface"
                      >
                        <span
                          className={cn(
                            "relative flex size-9 shrink-0 items-center justify-center rounded-md transition-colors",
                            here ? "bg-ink-950 text-brand-400" : "bg-slate-100 text-ink-950 group-hover:bg-ink-950 group-hover:text-brand-400",
                          )}
                          aria-hidden="true"
                        >
                          <Icon className="size-4" />
                          <span className="absolute -top-0.5 -right-0.5 size-1.5 rounded-full bg-brand-600 opacity-0 transition-opacity group-hover:opacity-100" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2 text-sm font-semibold text-ink-950">
                            {item.label}
                            {here ? <span className="h-1.5 w-1.5 rounded-full bg-brand-600" aria-hidden="true" /> : null}
                          </span>
                          <span className="mt-0.5 block text-[13px] leading-snug text-slate-500">{item.description}</span>
                        </span>
                        <ArrowRight
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-slate-300 transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-ink-950"
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              {menu.footer ? (
                <Link
                  href={menu.footer.href}
                  onClick={() => setOpenId(null)}
                  className="flex min-h-[44px] items-center justify-between border-t border-slate-200 bg-surface px-4.5 text-[13px] font-semibold text-ink-950 hover:underline"
                >
                  {menu.footer.label}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile drawer
  const [openMenuId, setOpenMenuId] = useState(null); // desktop dropdown
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll + close on Escape while the drawer is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => (e.matches ? setOpen(false) : setOpenMenuId(null));
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = () => setOpen(false);

  // The drawer is rendered OUTSIDE <header>: the header's backdrop-filter would otherwise become
  // the containing block for position:fixed children and trap the drawer inside the 64px bar.
  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-colors duration-200",
          scrolled || openMenuId ? "border-slate-200" : "border-transparent",
        )}
      >
        <nav aria-label="Primary" className="container-page flex h-16 items-center justify-between gap-6">
          <Link href="/" aria-label="Bitots — home" className="shrink-0 rounded-md">
            <Logo priority />
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navMenu.map((m) => (
              <li key={m.id}>
                {m.items ? (
                  <NavDropdown menu={m} pathname={pathname} open={openMenuId === m.id} setOpenId={setOpenMenuId} />
                ) : (
                  <Link
                    href={m.href}
                    aria-current={isCurrent(pathname, m.href) ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium transition-colors",
                      isCurrent(pathname, m.href)
                        ? "text-ink-950 underline decoration-brand-600 decoration-2 underline-offset-8"
                        : "text-slate-600 hover:text-ink-950",
                    )}
                  >
                    {m.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-1 lg:flex">
            <a href={`tel:${primaryPhone.e164}`} className={cn(btn.base, btn.ghost, btn.sm, "tabular-nums max-xl:hidden")}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              {primaryPhone.display}
            </a>
            <BookDemoLink className={cn(btn.base, btn.primary, btn.md)}>Book live demo</BookDemoLink>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <BookDemoLink className={cn(btn.base, btn.primary, btn.md, "max-sm:hidden")}>Book live demo</BookDemoLink>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-ink-950"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-[60] bg-ink-950/40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
              aria-hidden="true"
            />
            <motion.div
              key="drawer"
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-y-0 right-0 z-[70] flex w-[min(21rem,88vw)] flex-col border-l border-slate-200 bg-white lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 px-5">
                <Logo />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close menu"
                  autoFocus
                  className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-4">
                {navMenu
                  .filter((m) => m.items)
                  .map((m) => (
                    <div key={m.id} className="border-b border-slate-100 py-3">
                      <p className="eyebrow pt-1 text-[11px] text-slate-400">{m.label}</p>
                      <ul className="mt-1">
                        {m.items.map((item) => {
                          const here = isCurrent(pathname, item.href);
                          const Icon = iconFor(item.href);
                          return (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                onClick={close}
                                aria-current={here ? "page" : undefined}
                                className="flex min-h-[44px] items-center justify-between gap-3 text-[15px] font-medium text-ink-950"
                              >
                                <span className="flex items-center gap-3">
                                  <span className="flex size-7 items-center justify-center rounded-md bg-slate-100 text-ink-950" aria-hidden="true">
                                    <Icon className="size-3.5" />
                                  </span>
                                  {item.label}
                                </span>
                                {here ? <span className="h-1.5 w-1.5 rounded-full bg-brand-600" aria-hidden="true" /> : null}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                <ul className="divide-y divide-slate-100">
                  {navMenu
                    .filter((m) => m.href)
                    .map((m) => (
                      <li key={m.id}>
                        <Link
                          href={m.href}
                          onClick={close}
                          aria-current={isCurrent(pathname, m.href) ? "page" : undefined}
                          className="flex min-h-[52px] items-center justify-between text-[15px] font-medium text-ink-950"
                        >
                          {m.label}
                          {isCurrent(pathname, m.href) ? (
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-600" aria-hidden="true" />
                          ) : null}
                        </Link>
                      </li>
                    ))}
                  <li>
                    <Link href="/#live-demo" onClick={close} className="flex min-h-[52px] items-center text-[15px] font-medium text-ink-950">
                      Interactive product tour
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-4 border-t border-slate-200 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <div className="space-y-1 text-sm">
                  {siteConfig.phones.map((p) => (
                    <a
                      key={p.e164}
                      href={`tel:${p.e164}`}
                      className="flex min-h-[40px] items-center gap-2.5 font-medium tabular-nums text-ink-950"
                    >
                      <Phone className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      {p.display}
                    </a>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(btn.base, btn.secondary, btn.md)}
                  >
                    <FaWhatsapp className="size-5 text-emerald-700" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <BookDemoLink onNavigate={close} className={cn(btn.base, btn.primary, btn.md)}>
                    Book demo
                  </BookDemoLink>
                </div>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
