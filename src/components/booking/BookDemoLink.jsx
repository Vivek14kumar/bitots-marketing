"use client";

import Link from "next/link";
import { BOOK_DEMO_HREF } from "@/lib/siteConfig";

/**
 * "Book demo" link for global chrome (navbar, drawer, mobile bar). If the current page has its own
 * #book-demo form (product, solution and location pages do), scroll to it instead of leaving for the
 * homepage — so the lead keeps the right sourcePage. Otherwise it is a normal link to /#book-demo.
 */
export default function BookDemoLink({ className, children, onNavigate }) {
  const onClick = (e) => {
    onNavigate?.();
    const target = document.getElementById("book-demo");
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    window.history.replaceState(null, "", "#book-demo");
  };

  return (
    <Link href={BOOK_DEMO_HREF} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}
