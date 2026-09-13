"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/data/site";
import { ThemeToggle } from "./theme-toggle";
export function Header() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 48);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    const media = matchMedia("(min-width: 769px)");
    const close = () => {
      if (media.matches) {
        dialog.current?.close();
        document.body.style.overflow = "";
      }
    };
    media.addEventListener("change", close);
    return () => {
      media.removeEventListener("change", close);
      document.body.style.overflow = "";
    };
  }, []);
  function close() {
    dialog.current?.close();
    document.body.style.overflow = "";
    trigger.current?.focus();
  }
  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="shell nav-shell">
        <Link href="/" className="wordmark" aria-label="Ajay S home">
          AJAY<span>.</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                item.href !== "/#process" && pathname.startsWith(item.href)
                  ? "page"
                  : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <Link className="button nav-cta" href="/contact">
            Start a Project <ArrowUpRight size={16} />
          </Link>
          <button
            type="button"
            className="icon-button menu-trigger"
            aria-label="Open navigation"
            aria-haspopup="dialog"
            onClick={() => {
              dialog.current?.showModal();
              document.body.style.overflow = "hidden";
            }}
            ref={trigger}
          >
            <Menu size={22} />
          </button>
        </div>
        <dialog
          ref={dialog}
          className="mobile-menu"
          aria-label="Navigation"
          onKeyDown={(event) => {
            if (event.key !== "Tab") return;
            const items = event.currentTarget.querySelectorAll<HTMLElement>(
              "a[href], button:not([disabled])",
            );
            const first = items[0],
              last = items[items.length - 1];
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last?.focus();
            }
            if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first?.focus();
            }
          }}
          onClose={() => {
            document.body.style.overflow = "";
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="mobile-menu-inner">
            <div className="mobile-menu-top">
              <span className="wordmark">
                AJAY<span>.</span>
              </span>
              <button
                className="icon-button"
                type="button"
                onClick={close}
                aria-label="Close navigation"
              >
                <X />
              </button>
            </div>
            <nav aria-label="Mobile navigation">
              {navigation.map((item, index) => (
                <Link href={item.href} key={item.href} onClick={close}>
                  <span className="eyebrow">0{index + 1}</span>
                  {item.label}
                  <ArrowUpRight />
                </Link>
              ))}
              <Link href="/contact" className="mobile-contact" onClick={close}>
                Start a Project <ArrowUpRight />
              </Link>
            </nav>
            <p className="eyebrow">Independent engineering · Chennai, India</p>
          </div>
        </dialog>
      </div>
    </header>
  );
}
