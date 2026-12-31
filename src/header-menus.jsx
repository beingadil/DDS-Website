// Header menus and the mobile drawer load after the top bar first renders.
import { TopNavMegaMenu, TopNavMegaMenuItem } from "@astryxdesign/core/TopNav";
import { VStack } from "@astryxdesign/core/VStack";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { MobileNav } from "@astryxdesign/core/MobileNav";
import { SideNavItem, SideNavSection } from "@astryxdesign/core/SideNav";
import { logoHTML } from "./brand.js";
import { icon } from "./icons.js";
import { whatsappGlyph } from "./whatsapp.js";
import { SITE, SERVICES, SERVICE_GROUPS, waLink, WHATSAPP_DEFAULT_MESSAGE } from "./data/site.js";

const SERVICE_GROUPS_MENU = SERVICE_GROUPS.filter((group) => group.id !== "all");

function Glyph({ markup, className }) {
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

export function MegaMenu() {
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
  return <TopNavMegaMenu label="Services" items={megaItems} />;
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
          className="bg-[#128C7E] text-white hover:bg-[#0F7A6A]"
          icon={whatsappIcon}
          onClick={() => setMenuOpen(false)}
        />
      </VStack>
    </MobileNav>
  );
}
