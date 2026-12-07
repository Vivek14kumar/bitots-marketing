import { Mail, MessageCircle, Phone } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/siteConfig";
import { cn } from "@/lib/ui";
import { FaWhatsapp } from "react-icons/fa";

/** Direct contact rows: both phone numbers, email and WhatsApp. Server component. */
export default function ContactList({ className }) {
  const rows = [
    ...siteConfig.phones.map((p) => ({
      key: p.e164,
      href: `tel:${p.e164}`,
      icon: Phone,
      label: `Phone · ${p.label}`,
      value: p.display,
      numeric: true,
    })),
    { key: "email", href: `mailto:${siteConfig.email}`, icon: Mail, label: "Email", value: siteConfig.email },
    {
      key: "wa",
      href: whatsappLink(),
      icon: FaWhatsapp,
      label: "WhatsApp",
      value: "Chat with the team",
      external: true,
    },
  ];

  return (
    <ul className={cn("border-t border-slate-200", className)}>
      {rows.map(({ key, href, icon: Icon, label, value, numeric, external }) => (
        <li key={key} className="border-b border-slate-200">
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex min-h-[56px] items-center gap-4 py-3"
          >
            <Icon className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-ink-950" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="block text-xs text-slate-500">{label}</span>
              <span className={cn("block truncate font-medium text-ink-950 group-hover:underline", numeric && "tabular-nums")}>
                {value}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
