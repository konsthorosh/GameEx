"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Container } from "@/components/Container";
import { DropdownMenu } from "@/components/DropdownMenu";
import { APP_NAME, NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const NAV_LINK_CLASS =
  "rounded-md px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50";
const NAV_LINK_ACTIVE_CLASS =
  "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50";

const MENU_ITEM_CLASS =
  "flex items-center gap-2.5 px-4 py-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800";
const MENU_ITEM_ACTIVE_CLASS =
  "bg-zinc-100 font-semibold text-indigo-600 dark:bg-zinc-800 dark:text-indigo-400";

export function Header() {
  const pathname = usePathname();
  const isProfileSection = pathname.startsWith("/profile");

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="shrink-0 text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          {APP_NAME}
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {NAV_LINKS.map((link) => {
            if (link.href === "/profile") {
              return (
                <DropdownMenu
                  key={link.href}
                  align="right"
                  trigger={
                    <button
                      type="button"
                      className={cn(
                        "group flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        isProfileSection
                          ? NAV_LINK_ACTIVE_CLASS
                          : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50",
                      )}
                    >
                      Профиль
                      <svg
                        className="h-3.5 w-3.5 transition-transform duration-150 group-aria-expanded:rotate-180"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  }
                >
                  <Link
                    href="/profile"
                    role="menuitem"
                    aria-current={pathname === "/profile" ? "page" : undefined}
                    className={cn(
                      MENU_ITEM_CLASS,
                      pathname === "/profile" && MENU_ITEM_ACTIVE_CLASS,
                    )}
                  >
                    🎮 Мои игры
                  </Link>
                  <Link
                    href="/profile/settings"
                    role="menuitem"
                    aria-current={
                      pathname === "/profile/settings" ? "page" : undefined
                    }
                    className={cn(
                      MENU_ITEM_CLASS,
                      pathname === "/profile/settings" &&
                        MENU_ITEM_ACTIVE_CLASS,
                    )}
                  >
                    ⚙️ Настройки
                  </Link>
                </DropdownMenu>
              );
            }

            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  NAV_LINK_CLASS,
                  isActive && NAV_LINK_ACTIVE_CLASS,
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </Container>
    </header>
  );
}
