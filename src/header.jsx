import "@astryxdesign/core/astryx.css";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { Theme } from "@astryxdesign/core/theme";
import { TopNavItem, TopNavMegaMenu, TopNavMegaMenuItem } from "@astryxdesign/core/TopNav";
import { HStack } from "@astryxdesign/core/HStack";
import { VStack } from "@astryxdesign/core/VStack";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Icon } from "@astryxdesign/core/Icon";
import { MobileNav } from "@astryxdesign/core/MobileNav";
import { SideNavItem, SideNavSection } from "@astryxdesign/core/SideNav";
import { themes, defaultThemeSlug } from "./astryx-themes.js";
import { logoHTML } from "./brand.js";
import { icon } from "./icons.js";
import { whatsappGlyph } from "./whatsapp.js";
import {
  SITE,
  NAV_LINKS,
  SERVICES,
  SERVICE_GROUPS,
  waLink,
  WHATSAPP_DEFAULT_MESSAGE,
} from "./data/site.js";

const PAGE_HREF = {
  home: "/",
  services: "/services.html",
  gallery: "/gallery.html",
  workflow: "/workflow.html",
  faq: "/faq.html",
  contact: "/contact.html",
};

const SERVICE_GROUPS_MENU = SERVICE_GROUPS.filter((group) => group.id !== "all");

/** Astryx icon slots take nodes, so the site's inline SVG strings are wrapped
 * once here instead of duplicating the markup at every call site. */
function Glyph({ markup, className }) {
  // Defence in depth: only our own generated <svg>/<img>/<span> markup may
  // ever reach dangerouslySetInnerHTML; anything else renders nothing.
  const safe = typeof markup === "string" && /^<(svg|img|span)[\s>]/.test(markup) ? markup : "";
  return <span className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: safe }} />;
}

function ServiceGroup({ group }) {
  return (
    <VStack gap={1}>
      <Text type="label" color="secondary">
        {group.label}
      </Text>
      {SERVICES.filter((service) => service.group === group.id).map((service) => (
        <TopNavMegaMenuItem
          key={service.id}
          title={service.name}
          description={service.short}
          href={`/services.html#${service.id}`}
          icon={<Glyph className="header-service-icon" markup={icon(service.icon, 16, "#0078F0")} />}
        />
      ))}
    </VStack>
  );
}

const groupById = (id) => SERVICE_GROUPS_MENU.find((group) => group.id === id);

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

  // Services mega menu: the restorative list is long, so it gets its own
  // column while the shorter groups stack in the first one.
  const megaItems = (
    <>
      <VStack gap={4}>
        {["aligners", "planning", "scan"].map((id) => (
          <ServiceGroup key={id} group={groupById(id)} />
        ))}
        <Button label="All services" href="/services.html" variant="secondary" size="sm" />
      </VStack>
      <ServiceGroup group={groupById("restorative")} />
    </>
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
          <TopNavMegaMenu label="Services" items={megaItems} />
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
            className="header-wa max-md:hidden bg-brand-500 text-white hover:bg-brand-600"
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

      <MobileNav
        isOpen={isMenuOpen}
        onOpenChange={setMenuOpen}
        label="Menu"
        side="end"
        width={360}
        header={
          <a
            href="/"
            aria-label={`${SITE.name} home`}
            className="header-logo header-logo--drawer flex items-center"
            dangerouslySetInnerHTML={{ __html: logoHTML({ size: 34 }) }}
          />
        }
      >
        <VStack gap={5} className="header-drawer-body">
          <SideNavSection title="Pages">
            <SideNavItem label="Home" href="/" isSelected={page === "home"} onClick={() => setMenuOpen(false)} />
            <SideNavItem label="Services" href="/services.html" isSelected={page === "services"} onClick={() => setMenuOpen(false)} />
            <SideNavItem label="Gallery" href="/gallery.html" isSelected={page === "gallery"} onClick={() => setMenuOpen(false)} />
            <SideNavItem label="Workflow" href="/workflow.html" isSelected={page === "workflow"} onClick={() => setMenuOpen(false)} />
            <SideNavItem label="FAQ" href="/faq.html" isSelected={page === "faq"} onClick={() => setMenuOpen(false)} />
            <SideNavItem label="Contact" href="/contact.html" isSelected={page === "contact"} onClick={() => setMenuOpen(false)} />
          </SideNavSection>

          <SideNavSection title="Services" subtitle="Everything our digital dental lab does">
            {SERVICE_GROUPS_MENU.map((group) => (
              <SideNavItem key={group.id} label={group.label} collapsible={{ defaultIsCollapsed: true }}>
                {SERVICES.filter((service) => service.group === group.id).map((service) => (
                  <SideNavItem
                    key={service.id}
                    label={service.name}
                    href={`/services.html#${service.id}`}
                    onClick={() => setMenuOpen(false)}
                  />
                ))}
              </SideNavItem>
            ))}
          </SideNavSection>

          <Button
            label="WhatsApp us"
            href={waLink(WHATSAPP_DEFAULT_MESSAGE)}
            target="_blank"
            rel="noopener"
            variant="primary"
            width="100%"
            className="bg-brand-500 text-white hover:bg-brand-600"
            icon={whatsappIcon}
            onClick={() => setMenuOpen(false)}
          />
        </VStack>
      </MobileNav>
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
