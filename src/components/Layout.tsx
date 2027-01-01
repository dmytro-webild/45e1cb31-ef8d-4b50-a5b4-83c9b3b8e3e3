import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="tray" data-pattern="none">
      <svg aria-hidden="true" width="0" height="0" className="pointer-events-none absolute">
        <defs>
          <filter id="sm-logo-knockout" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.914 0 0 0 0  0 0.949 0 0 0  0 0 0.933 0 0  0.42 0.42 0.42 0 -0.18"
            />
          </filter>
        </defs>
      </svg>
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="System Maven"
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Process",
              href: "#metrics-tray-counters"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Recognition",
              href: "#customers"
            },
            {
              name: "Reviews",
              href: "#reviews"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            }
          ]}
          cta={{
            text: "Start a build",
            href: "#contact-dark-form-card"
          }}
          introDelay={1.2}
          logoSrc="https://storage.googleapis.com/webild/users/user_3OII0fwgBWN9rIshCLuq77N8hav/uploaded-1798826415693-njd57q65.jpg"
        />
      </header>
      <main className="flex-grow" data-button="chip" data-card="tray" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="System Maven"
          wordmark="System Maven."
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Gaming PCs",
                  href: "#services"
                },
                {
                  text: "Website Creation",
                  href: "#services"
                },
                {
                  text: "Tech Help",
                  href: "#services"
                },
                {
                  text: "Repair & Troubleshooting",
                  href: "#services"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Local Recognition",
                  href: "#customers"
                },
                {
                  text: "Reviews",
                  href: "#reviews"
                },
                {
                  text: "Home",
                  href: "#home"
                }
              ]
            },
            {
              title: "Orders",
              links: [
                {
                  text: "How Orders Work",
                  href: "#metrics-tray-counters"
                },
                {
                  text: "Workshop Schedule",
                  href: "#faq-tray-accordion-1"
                },
                {
                  text: "Privacy",
                  href: "#"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "systemmavenco@gmail.com",
                  href: "mailto:systemmavenco@gmail.com"
                },
                {
                  text: "systemmaven.co",
                  href: "https://systemmaven.co"
                },
                {
                  text: "Message the Founders",
                  href: "#contact-dark-form-card"
                }
              ]
            }
          ]}
          socials={[
            {
              icon: "instagram",
              label: "@system_maven",
              href: "https://www.instagram.com/system_maven/",
              ariaLabel: "System Maven on Instagram (@system_maven)"
            },
            {
              icon: "linkedin",
              label: "Gavin Intellisano",
              href: "https://www.linkedin.com/in/gavinintellisano/",
              ariaLabel: "Gavin Intellisano on LinkedIn"
            },
            {
              icon: "linkedin",
              label: "Mason Fonseca",
              href: "https://www.linkedin.com/in/mason-fonseca-b66791448/",
              ariaLabel: "Mason Fonseca on LinkedIn"
            }
          ]}
          copyright="© 2027 System Maven. All rights reserved."
          topText="Back to top"
          logoSrc="https://storage.googleapis.com/webild/users/user_3OII0fwgBWN9rIshCLuq77N8hav/uploaded-1798826415693-njd57q65.jpg"
        />
      </footer>
    </div>
  );
}
