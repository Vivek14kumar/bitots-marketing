import { MessageCircle } from "lucide-react";
import BookDemoLink from "@/components/booking/BookDemoLink";
import { whatsappLink } from "@/lib/siteConfig";
import { btn, cn } from "@/lib/ui";

/** Sticky bottom conversion bar — phones & small tablets only. Server component (BookDemoLink is the client island). */
export default function MobileCTABar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:hidden"
      role="region"
      aria-label="Quick contact"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(btn.base, btn.whatsapp, btn.sm, "whitespace-nowrap")}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
        <BookDemoLink className={cn(btn.base, btn.primary, btn.sm, "whitespace-nowrap")}>Book free demo</BookDemoLink>
      </div>
    </div>
  );
}
