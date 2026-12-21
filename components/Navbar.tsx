"use client";

import { cn } from "cn";
import { Button, buttonVariants } from "./ui/button";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS, request_document } from "@/constants/links";
import { ChevronRight, FilePlus2, LogIn, Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./ui/sheet";

const primaryButton = cn(
  buttonVariants(),
  "h-10 gap-2 rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white shadow-sm hover:bg-slate-800",
);

const outlineButton = cn(
  buttonVariants({ variant: "outline" }),
  "h-10 gap-2 rounded-lg border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 shadow-none hover:bg-slate-50",
);

const Seal = ({ priority = false }: { priority?: boolean }) => (
  <Image
    src="/logo/san-isidro.svg"
    alt=""
    width={40}
    height={40}
    priority={priority}
    className="size-10 shrink-0 rounded-full object-contain"
  />
);

const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-312 items-center justify-between gap-3 px-4 sm:px-6 lg:px-4"
      >
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Seal priority />
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-semibold leading-5 text-slate-900">
              Barangay San Isidro
            </span>
            <span className="truncate text-xs leading-4 text-slate-500">
              Taytay, Rizal
            </span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-6 lg:flex">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-slate-50 hover:text-slate-900",
                    isActive(href)
                      ? "bg-slate-100 text-slate-900"
                      : "text-slate-600",
                  )}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <span aria-hidden className="h-6 w-px bg-slate-200" />

          <div className="flex items-center gap-2">
            <Link href="/sign-in" className={outlineButton}>
              <LogIn className="size-4" />
              Sign In
            </Link>
            <Link href={request_document} className={primaryButton}>
              <FilePlus2 className="size-4" />
              Request Document
            </Link>
          </div>
        </div>

        {/* Phone and tablet */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <Link
            href={request_document}
            className={cn(primaryButton, "hidden sm:inline-flex")}
          >
            <FilePlus2 className="size-4" />
            Request Document
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="size-11"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Menu className="size-5" />
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetContent
            side="right"
            className="gap-0 bg-white p-0 font-sans"
            style={{ width: "min(85vw, 20rem)" }}
          >
            <SheetHeader className="flex-row items-center gap-3 border-b border-slate-200 py-4 pr-12 pl-5">
              <Seal />
              <div className="min-w-0 text-left">
                <SheetTitle className="text-sm font-semibold text-slate-900">
                  Barangay San Isidro
                </SheetTitle>
                <SheetDescription className="text-xs text-slate-500">
                  Taytay, Rizal
                </SheetDescription>
              </div>
            </SheetHeader>

            <ul className="flex-1 space-y-1 overflow-y-auto p-3">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={close}
                    aria-current={isActive(href) ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors hover:bg-slate-50",
                      isActive(href)
                        ? "bg-slate-100 text-slate-900"
                        : "text-slate-600",
                    )}
                  >
                    {label}
                    <ChevronRight aria-hidden className="size-4 text-slate-400" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-2 border-t border-slate-200 p-4">
              <Link
                href={request_document}
                onClick={close}
                className={cn(primaryButton, "h-11")}
              >
                <FilePlus2 className="size-4" />
                Request Document
              </Link>
              <Link
                href="/sign-in"
                onClick={close}
                className={cn(outlineButton, "h-11")}
              >
                <LogIn className="size-4" />
                Sign In
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
};

export default Navbar;