"use client";

import type { ComponentType, SVGProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconBath,
  IconBox,
  IconFaucet,
  IconGrid,
  IconInstallation,
  IconSink,
  IconTag,
  IconToilet,
} from "@/components/icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/** Иконки категорий по slug; для новой категории без иконки — общая «этикетка». */
const CATEGORY_ICONS: Record<string, Icon> = {
  vanny: IconBath,
  rakoviny: IconSink,
  unitazy: IconToilet,
  smesiteli: IconFaucet,
  installyacii: IconInstallation,
};

export default function NavLinks({ categories }: { categories: { slug: string; name: string }[] }) {
  const pathname = usePathname();
  const links: { href: string; label: string; Icon: Icon }[] = [
    { href: "/catalog", label: "Весь каталог", Icon: IconGrid },
    ...categories.map((c) => ({
      href: `/catalog/${c.slug}`,
      label: c.name,
      Icon: CATEGORY_ICONS[c.slug] ?? IconTag,
    })),
    { href: "/brands", label: "Бренды", Icon: IconTag },
    { href: "/optom", label: "Опт", Icon: IconBox },
  ];

  return (
    <ul className="scrollbar-none -mx-4 flex h-12 items-center gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      {links.map(({ href, label, Icon }) => {
        const active = href === "/catalog" ? pathname === "/catalog" : pathname.startsWith(href);
        return (
          <li key={href} className="shrink-0">
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={`relative flex h-12 items-center gap-2 px-3 text-[15px] transition-colors ${
                active ? "font-semibold text-ink" : "text-ink-soft hover:text-ink"
              }`}
            >
              <Icon width={18} height={18} className={`shrink-0 ${active ? "text-cobalt" : ""}`} />
              {label}
              {active && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-cobalt" />}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
