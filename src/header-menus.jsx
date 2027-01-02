// Header menus and the mobile drawer load after the top bar first renders.
import { TopNavMegaMenu, TopNavMegaMenuItem } from "@astryxdesign/core/TopNav";
import { VStack } from "@astryxdesign/core/VStack";
import { Button } from "@astryxdesign/core/Button";
import { MobileNav } from "@astryxdesign/core/MobileNav";
import { SideNavItem, SideNavSection } from "@astryxdesign/core/SideNav";
import { logoHTML } from "./brand.js";
import { icon } from "./icons.js";
import { whatsappGlyph } from "./whatsapp.js";
import { arrowNE } from "./home/ui.js";
import { SITE, SERVICES, SERVICE_GROUPS, serviceHref, waLink, WHATSAPP_DEFAULT_MESSAGE } from "./data/site.js";

const SERVICE_GROUPS_MENU = SERVICE_GROUPS.filter((group) => group.id !== "all");

// Four tidy columns instead of one long list. Crowns and veneers are split so
// each column stays short; every item links to its own service page.
const MENU_GROUPS = [
  { title: "Aligners", ids: ["clear-aligner-planning", "clear-aligner-manufacturing"] },
  {
    title: "Crowns",
    ids: ["zirconia-crowns", "emax-crowns", "scan-based-zirconia", "scan-based-pfm", "endo-crowns"],
  },
  { title: "Veneers & inlays", ids: ["veneers", "inlay-onlay", "lithium-disilicate"] },
  { title: "Planning & scans", ids: ["implant-planning", "home-intraoral-scan"] },
];

function Glyph({ markup, className }) {
  const safe = typeof markup === "string" && /^<(svg|img|span)[\s>]/.test(markup) ? markup : "";
  return <span className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: safe }} />;
}

const serviceById = (id) => SERVICES.find((service) => service.id === id);

function MenuItem({ service }) {
  return (
    <TopNavMegaMenuItem
      title={service.name}
      href={serviceHref(service.id)}
      icon={<Glyph className="header-service-icon" markup={icon(service.icon, 16, "currentColor")} />}
    />
  );
}

export function MegaMenu() {
  return (
    <TopNavMegaMenu
      label="Services"
      items={
        <div className="hdr-mega">
          <div className="hdr-mega-head">
            <div>
              <p className="hdr-mega-eyebrow font-sf-mono">Services</p>
              <p className="hdr-mega-title">Twelve digital lab services.</p>
            </div>
            <a className="hdr-mega-all" href="/services.html">
              All 12 services <Glyph markup={arrowNE(14)} />
            </a>
          </div>
          <div className="hdr-mega-grid">
            {MENU_GROUPS.map((group) => (
              <div className="hdr-mega-col" key={group.title}>
                <p className="hdr-mega-group font-sf-mono">{group.title}</p>
                {group.ids.map((id) => {
                  const service = serviceById(id);
                  return service ? <MenuItem key={id} service={service} /> : null;
                })}
              </div>
            ))}
          </div>
          <div className="hdr-mega-foot">
            <p className="hdr-mega-note">Not sure which service fits? Send the scan and notes on WhatsApp.</p>
            <a
              className="hdr-mega-cta"
              href={waLink(WHATSAPP_DEFAULT_MESSAGE)}
              target="_blank"
              rel="noopener"
            >
              Start a case on WhatsApp <Glyph markup={arrowNE(14)} />
            </a>
          </div>
        </div>
      }
    />
  );
}

export function MobileNavDrawer({ page, isOpen, setMenuOpen }) {
  const whatsappIcon = <Glyph markup={whatsappGlyph(15)} />;
  return (
    <MobileNav
      isOpen={isOpen}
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
                  href={serviceHref(service.id)}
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
          className="bg-[#0d141c] text-white hover:bg-[#0078f0]"
          icon={whatsappIcon}
          onClick={() => setMenuOpen(false)}
        />
      </VStack>
    </MobileNav>
  );
}
