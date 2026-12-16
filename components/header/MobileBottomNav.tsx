"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart/CartContext";
import {
  AccountIcon,
  BagIcon,
  CategoriesIcon,
  HomeIcon,
  ShopIcon,
} from "@/components/ui/NavIcons";

// Fashion Classic is the editorial theme: square corners, hairlines, small
// tracked capitals. So the bar is a flat full-width strip with a hairline on
// top; the active tab is marked by a thin ink rule on its top edge, never a
// filled shape. The bag count is a square tag like the header's.

const TABS = [
  { key: "home", href: "/", label: "Home", Icon: HomeIcon },
  { key: "shop", href: "/shop", label: "Shop", Icon: ShopIcon },
  { key: "categories", href: "/categories", label: "Categories", Icon: CategoriesIcon },
  { key: "bag", href: null, label: "Bag", Icon: BagIcon },
  { key: "account", href: "/login", label: "Account", Icon: AccountIcon },
] as const;

function isActive(pathname: string, href: string | null) {
  if (!href) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const { itemCount, openDrawer } = useCart();
  const hidden = pathname === "/checkout" || pathname.startsWith("/checkout/");

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--sf-bottom-nav", hidden ? "0px" : "62px");
    return () => {
      root.style.removeProperty("--sf-bottom-nav");
    };
  }, [hidden]);

  if (hidden) return null;

  return (
    <>
      <div aria-hidden className="h-[62px] lg:hidden" />
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-40 border-t hairline bg-[var(--background)] pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_28px_-6px_rgba(0,0,0,0.22)] lg:hidden"
      >
        <div className="grid grid-cols-5">
          {TABS.map(({ key, href, label, Icon }) => {
            const active = isActive(pathname, href);
            const inner = (
              <>
                <span
                  aria-hidden
                  className={`absolute inset-x-5 top-0 h-[2px] transition-opacity ${
                    active ? "bg-[var(--ink)] opacity-100" : "opacity-0"
                  }`}
                />
                <span className="relative">
                  <Icon className="size-[22px]" />
                  {key === "bag" && itemCount > 0 ? (
                    <span className="absolute -right-2.5 -top-1.5 inline-flex h-[16px] min-w-[16px] items-center justify-center bg-[var(--brand)] px-1 text-[9px] font-semibold leading-none text-white">
                      {itemCount}
                    </span>
                  ) : null}
                </span>
                <span className="text-[9px] font-medium uppercase tracking-[0.16em]">{label}</span>
              </>
            );
            const cls = `relative flex h-[62px] flex-col items-center justify-center gap-1 transition-colors ${
              active ? "text-[var(--ink)]" : "text-[var(--muted-foreground)]"
            }`;
            return href ? (
              <Link key={key} href={href} aria-current={active ? "page" : undefined} className={cls}>
                {inner}
              </Link>
            ) : (
              <button key={key} type="button" onClick={openDrawer} className={cls}>
                {inner}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
