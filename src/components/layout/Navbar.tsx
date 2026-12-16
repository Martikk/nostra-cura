import { scrollToSection } from "../../hooks/useHashScroll";
import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { divisionFromLocation, divisionList, divisions, isDivisionHome, sectionHref, switchTarget } from "../../divisions";
import type { DivisionKey } from "../../divisions";
import { withViewTransition } from "../../lib/transition";
import "./Navbar.css";

/** Читаем CSS-переменную --nav-h (fallback 92px) */
function useNavOffset(fallback = 92) {
  return useMemo(() => {
    if (typeof window === "undefined") return fallback;
    const root = getComputedStyle(document.documentElement);
    const raw = root.getPropertyValue("--nav-h").trim();
    const px = parseInt(raw.replace("px", ""), 10);
    return Number.isFinite(px) ? px + 12 /* небольшой зазор */ : fallback;
  }, [fallback]);
}

function Check() {
  return <svg className="switcher__check" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 10.5 4 4 8-9" /></svg>;
}

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const current = divisionFromLocation(location.pathname, location.search);
  // Shared pages without a known division (404, bare privacy link) fall back to People links.
  const division = divisions[current ?? "people"];
  const isHome = isDivisionHome(location.pathname, division.key);

  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const [switching, setSwitching] = useState(false);
  const wasOpen = useRef(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const switchRef = useRef<HTMLDivElement>(null);
  const switchBtnRef = useRef<HTMLButtonElement>(null);
  const switchId = useId();
  const NAV_OFFSET = useNavOffset();

  // Подсветка текущей секции (работает только на главной странице дивизиона)
  useEffect(() => {
    if (!isHome) return;
    const observers: IntersectionObserver[] = [];
    division.sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const io = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActive(id),
        { threshold: 0.5, rootMargin: `-${Math.max(0, NAV_OFFSET - 8)}px 0px -20% 0px` }
      );
      io.observe(el);
      observers.push(io);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [NAV_OFFSET, isHome, division]);

  // Блокируем скролл страницы при открытом меню
  useEffect(() => {
    const root = document.documentElement;
    if (open) root.classList.add("no-scroll");
    else root.classList.remove("no-scroll");
    return () => root.classList.remove("no-scroll");
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 901px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); else setSwitching(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  // Закрытие по ESC и возврат фокуса на кнопку
  useEffect(() => {
    if (!open) return;
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('#mobile-sheet a'));
    links[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab") {
        const first = btnRef.current, last = links[links.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open && wasOpen.current) btnRef.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  // Service switcher: Escape returns focus to its button; an outside press just closes it.
  useEffect(() => {
    if (!switching) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setSwitching(false);
      switchBtnRef.current?.focus({ preventScroll: true });
    };
    const onPress = (e: PointerEvent) => { if (!switchRef.current?.contains(e.target as Node)) setSwitching(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onPress); };
  }, [switching]);

  const plainClick = (e: React.MouseEvent) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

  // Секция текущего дивизиона: на его главной плавно скроллим, с других страниц переходим с hash
  const goTo = (id: string, e: React.MouseEvent) => {
    if (!plainClick(e)) return;
    e.preventDefault();
    setOpen(false);
    navigate(sectionHref(division.key, id));
    if (isHome) scrollToSection(id);
  };

  const switchTo = (key: DivisionKey, e: React.MouseEvent) => {
    if (!plainClick(e)) return;
    e.preventDefault();
    setOpen(false);
    setSwitching(false);
    if (key === current && isHome) { navigate(sectionHref(key, "home")); scrollToSection("home"); return; }
    const target = key === current ? divisions[key].base : switchTarget(key, location.pathname, isHome ? active : null);
    withViewTransition(() => navigate(target));
  };

  const sectionLinks = (extraClass: string) => (
    <nav className={"nav__links " + extraClass} aria-label={`${division.name} sections`}>
      {division.sections.map(({ id, label }) => (
        <Link
          key={id}
          to={sectionHref(division.key, id)}
          className={active === id && isHome ? "active" : ""}
          aria-current={active === id && isHome ? "location" : undefined}
          onClick={(e) => goTo(id, e)}
        >
          {label}
        </Link>
      ))}
    </nav>
  );

  const divisionLinks = (className: string) => divisionList.map((item) => (
    <Link
      key={item.key}
      className={className + (item.key === current ? " is-current" : "")}
      to={item.base}
      aria-current={item.key === current ? "true" : undefined}
      onClick={(e) => switchTo(item.key, e)}
    >
      <span>{item.name}</span>
      {item.key === current && <Check />}
    </Link>
  ));

  return (
    <>
    <header className={"nav" + (open ? " nav--menu-open" : "")}>
      <div className="nav__inner">
        {/* Логотип → вход с выбором сервиса */}
        <Link className="brand" to="/" aria-label="NCCG — choose a service" onClick={() => { setOpen(false); setSwitching(false); }}>
<img className="brand__nccg" src="/images/nccg-logo-header-440.webp" alt="NCCG — Nostra Cura Consulting Group" width={440} height={147} />
        </Link>

        {/* Переключатель сервисов (десктоп) */}
        <div className="switcher" ref={switchRef}>
          <button
            ref={switchBtnRef}
            type="button"
            className="switcher__btn"
            aria-expanded={switching}
            aria-controls={switchId}
            onClick={() => setSwitching((v) => !v)}
          >
            <span className="switcher__label">{current ? division.name : "Choose a service"}</span>
            <svg className="switcher__chevron" viewBox="0 0 12 8" width="12" height="8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m1 1.5 5 5 5-5" /></svg>
          </button>
          <div id={switchId} className={"switcher__menu" + (switching ? " is-open" : "")} inert={!switching}>
            <p className="switcher__title" id={switchId + "-title"}>NCCG services</p>
            <nav aria-labelledby={switchId + "-title"}>{divisionLinks("switcher__item")}</nav>
          </div>
        </div>

        {/* Текущий сервис остаётся видимым на телефоне при закрытом меню */}
        {current && <span className="nav__division">{division.shortName}</span>}

        {sectionLinks("nav__links--desktop")}

        {/* Кнопка меню (мобилка) */}
        <button
          ref={btnRef}
          className={"nav__menu-btn" + (open ? " is-open" : "")}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-sheet"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav__menu-label">Menu</span>
          <span className="nav__burger" aria-hidden />
        </button>
      </div>

    </header>
      {/* Overlays are siblings: header backdrop-filter must not contain fixed panels. */}
      <div
        className={"nav__backdrop" + (open ? " is-open" : "")}
        onClick={() => setOpen(false)}
        aria-hidden={true}
      />

      {/* Выезжающая панель: сначала выбор сервиса, затем разделы */}
      <div
        id="mobile-sheet"
        className={"nav__sheet" + (open ? " is-open" : "")}
        inert={!open}
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <nav className="nav__services" aria-label="NCCG services">{divisionLinks("nav__service")}</nav>
        {sectionLinks("nav__links--mobile")}
      </div>
    </>
  );
}
