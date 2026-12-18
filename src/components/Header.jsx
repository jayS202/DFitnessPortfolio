import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SITE } from "../data/site.js";
import { clamp01, reduceMotion } from "../motion/env.js";
import { onFrame } from "../motion/scroll.js";
import { animate, CONFIG } from "../motion/spring.js";
import { Wordmark } from "./ui.jsx";

function MenuSheet({ onClose }) {
  const sheetRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current.focus();
    document.documentElement.style.overflow = "hidden";
    const items = [...sheetRef.current.querySelectorAll("nav li")];
    const cancels = items.map((li, i) => {
      if (!reduceMotion) li.style.opacity = "0";
      return animate(CONFIG.item, 120 + i * 55, (v) => {
        li.style.opacity = clamp01(v);
        li.style.transform = `translateY(${(1 - v) * 0.75}rem)`;
      });
    });
    return () => {
      document.documentElement.style.overflow = "";
      cancels.forEach((cancel) => cancel());
    };
  }, []);

  const onKeyDown = (e) => {
    if (e.key === "Escape") onClose(true);
    if (e.key !== "Tab") return;
    const focusables = [...sheetRef.current.querySelectorAll("a, button")];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const follow = () => onClose(false);

  return createPortal(
    <div className="sheet is-open" id="menu-sheet" role="dialog" aria-modal="true" aria-label="Menu" ref={sheetRef} onKeyDown={onKeyDown}>
      <div className="sheet-top">
        <Wordmark onClick={follow} />
        <button className="sheet-close" type="button" aria-label="Close menu" ref={closeRef} onClick={() => onClose(true)}>
          <span />
          <span />
        </button>
      </div>
      <nav aria-label="Mobile">
        <ul>
          {SITE.nav.map((item) => (
            <li key={item.href + item.label}>
              <a href={item.href} onClick={follow}>{item.label}</a>
            </li>
          ))}
          <li>
            <a href="#join" className="is-cta" onClick={follow}>Join now →</a>
          </li>
        </ul>
      </nav>
      <p className="sheet-foot">
        {SITE.city}, {SITE.region}
      </p>
    </div>,
    document.body,
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const burgerRef = useRef(null);

  useEffect(
    () => onFrame(() => headerRef.current.classList.toggle("is-scrolled", window.scrollY > 24)),
    [],
  );

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setOpen(false);
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const close = useCallback((restoreFocus) => {
    setOpen(false);
    if (restoreFocus) burgerRef.current?.focus();
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <Wordmark />
      <nav className="primary-nav" aria-label="Primary">
        <ul>
          {SITE.nav.map((item) => (
            <li key={item.href + item.label}>
              <a className="nav-link" href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="header-cta" href="#join">
        <span aria-hidden="true">[ </span>Join now<span aria-hidden="true"> → ]</span>
      </a>
      <button
        className="burger"
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="menu-sheet"
        ref={burgerRef}
        onClick={() => setOpen(true)}
      >
        <span />
        <span />
      </button>
      {open ? <MenuSheet onClose={close} /> : null}
    </header>
  );
}
