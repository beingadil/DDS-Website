import "@astryxdesign/core/astryx.css";
import { lazy, Suspense, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { Theme } from "@astryxdesign/core/theme";
import { TopNavItem } from "@astryxdesign/core/TopNav";
import { HStack } from "@astryxdesign/core/HStack";
import { Button } from "@astryxdesign/core/Button";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Icon } from "@astryxdesign/core/Icon";
import { themes, defaultThemeSlug } from "./astryx-themes.js";
import { logoHTML } from "./brand.js";
import { icon } from "./icons.js";
import { whatsappGlyph } from "./whatsapp.js";
import { SITE, NAV_LINKS, waLink, WHATSAPP_DEFAULT_MESSAGE } from "./data/site.js";

const LazyMegaMenu = lazy(() => import("./header-menus.jsx").then((m) => ({ default: m.MegaMenu })));
const LazyMobileNav = lazy(() => import("./header-menus.jsx").then((m) => ({ default: m.MobileNavDrawer })));

const PAGE_HREF = {
  home: "/",
  services: "/services.html",
  gallery: "/gallery.html",
  workflow: "/workflow.html",
  faq: "/faq.html",
  contact: "/contact.html",
};

/** Astryx icon slots take nodes, so the site's inline SVG strings are wrapped
 * once here instead of duplicating the markup at every call site. */
function Glyph({ markup, className }) {
  // Defence in depth: only our own generated <svg>/<img>/<span> markup may
  // ever reach dangerouslySetInnerHTML; anything else renders nothing.
  const safe = typeof markup === "string" && /^<(svg|img|span)[\s>]/.test(markup) ? markup : "";
  return <span className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: safe }} />;
}

function Header({ page, lenis }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeHref = PAGE_HREF[page] || "/";

  const setMenuOpen = (open) => {
    setIsMenuOpen(open);
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  };

  // The drawer is the navigation below the desktop breakpoint: close it if
  // the viewport grows past where the burger disappears.
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [isMenuOpen]);

  const whatsappIcon = <Glyph markup={whatsappGlyph(15)} />;
  const servicesLink = NAV_LINKS.find((link) => link.dropdown);
  const servicesFallback = (
    <TopNavItem
      label={servicesLink?.label || "Services"}
      href={servicesLink?.href || "/services.html"}
      icon={<Glyph className="header-nav-icon" markup={icon(servicesLink?.icon || "squares-2x2", 15, "currentColor")} />}
    />
  );

  return (
    <Theme theme={themes[defaultThemeSlug]} mode="light">
      <HStack
        gap={3}
        vAlign="center"
        className="header-row mx-auto w-full justify-between px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10 xl:px-16"
      >
        <a
          href="/"
          aria-label={`${SITE.name} home`}
          className="header-logo flex w-fit items-center lg:justify-self-start"
          dangerouslySetInnerHTML={{ __html: logoHTML({ size: 42 }) }}
        />

        <HStack gap={1} vAlign="center" className="nav-capsule hidden lg:flex lg:justify-self-center">
          <Suspense fallback={servicesFallback}>
            <LazyMegaMenu />
          </Suspense>
          {NAV_LINKS.filter((link) => !link.dropdown).map((link) => (
            <TopNavItem
              key={link.href}
              label={link.label}
              href={link.href}
              isSelected={activeHref === link.href}
              icon={<Glyph className="header-nav-icon" markup={icon(link.icon, 15, "currentColor")} />}
            />
          ))}
        </HStack>

        <HStack gap={2} vAlign="center" className="lg:justify-self-end">
          <span className="header-only-full mr-3 hidden flex-col items-end leading-none xl:flex">
            <span className="font-sf-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
              Digital dental lab
            </span>
            <span className="mt-1.5 text-[11.5px] font-medium text-neutral-600">Gujranwala · Lahore</span>
          </span>
          <Button
            label="WhatsApp us"
            href={waLink(WHATSAPP_DEFAULT_MESSAGE)}
            target="_blank"
            rel="noopener"
            variant="primary"
            size="sm"
            className="header-wa max-md:hidden bg-[#0d141c] text-white hover:bg-[#0078f0]"
            icon={whatsappIcon}
            endContent={<Icon icon="externalLink" size="sm" />}
          />
          <IconButton
            label="Open menu"
            icon={<Icon icon="menu" />}
            variant="ghost"
            className="header-burger lg:hidden"
            onClick={() => setMenuOpen(true)}
          />
        </HStack>
      </HStack>

      <Suspense fallback={null}>
        <LazyMobileNav page={page} isOpen={isMenuOpen} setMenuOpen={setMenuOpen} />
      </Suspense>
    </Theme>
  );
}

/**
 * Mounts the Astryx-powered header into #site-header.
 *
 * Rendered synchronously so the logo already exists when the intro animation
 * looks for `.header-logo`.
 */
export function mountHeader({ page, lenis }) {
  const container = document.getElementById("site-header");
  if (!container) return;
  const root = createRoot(container);
  flushSync(() => {
    root.render(<Header page={page} lenis={lenis} />);
  });
}
