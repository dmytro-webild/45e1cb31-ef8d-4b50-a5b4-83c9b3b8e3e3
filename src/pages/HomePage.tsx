import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import MetricsTrayCounters from "@/components/sections/metrics/MetricsTrayCounters";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="System Maven"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Trumbull, CT"
          title="Custom PCs and local tech help"
          description="Custom computers, everyday troubleshooting, and hands-on help fixing things from two student founders in Trumbull."
          primaryButton={{
            text: "Start a build",
            href: "#contact-dark-form-card"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/high-angle-white-keyboard-with-lights_23-2149680242.jpg"
          imageAlt="glowing gaming keyboard"
          introDelay={1.2}
          kpis={[
            {
              label: "Systems built",
              value: "42",
              delta: "+8",
              trend: [
                3,
                5,
                4,
                7,
                8,
                9,
                11
              ]
            },
            {
              label: "Stress tested",
              value: "100%",
              delta: "Passed"
            },
            {
              label: "Repairs logged",
              value: "85+",
              trend: [
                8,
                10,
                12,
                16,
                18,
                21
              ]
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Services"
          title="Hardware built and fixed in Trumbull"
          description="Custom computers, repairs, and everyday tech help, tailored to how you play or work."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/modern-monitor-elegant-table_23-2150706405.jpg"
          items={[
            {
              tag: "Gaming",
              title: "Custom gaming PCs",
              description: "High-performance rigs matched to the games you play and your budget.",
              tags: [
                "GPU Sizing",
                "NVMe Storage",
                "Airflow",
                "Cable Routing",
                "BIOS Tuning",
                "Stress Test"
              ]
            },
            {
              title: "Tested before handoff",
              description: "Every custom system goes through full stability checks before delivery.",
              value: "100%",
              valueLabel: "custom-spec builds verified"
            },
            {
              title: "Everyday tech help",
              description: "Hands-on help with setups, software issues, slow devices, and getting things working again.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-cleaning-her-laptop-key-board_23-2149402396.jpg",
              imageAlt: "technician setting up laptop and desktop"
            },
            {
              title: "What comes included",
              description: "Practical steps for custom builds, fixes, and everyday tech support.",
              rows: [
                {
                  label: "Part compatibility check",
                  value: "Included"
                },
                {
                  label: "Operating system setup",
                  value: "Clean"
                },
                {
                  label: "Hardware diagnostics",
                  value: "Thorough"
                }
              ]
            },
            {
              title: "Repair and troubleshooting",
              description: "Diagnostics, part replacements, and fixes for slow or broken computers.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-circuit-board-repair_23-2148419136.jpg",
              imageAlt: "Top view circuit board repair"
            },
            {
              title: "Focused service lineup",
              description: "Custom computers, hands-on repairs, and everyday tech help.",
              value: "3",
              valueLabel: "core service specialties"
            }
          ]}
        />
      </div>

      <div id="metrics-tray-counters" data-webild-section="MetricsTrayCounters" data-webild-section-id="MetricsTrayCounters-1" data-section="metrics-tray-counters">
        <MetricsTrayCounters
          tag={{
            text: "Order process",
            icon: "ListChecks"
          }}
          title="Three steps from request to delivery"
          description="Submit your request at systemmaven.co, pay the service fee, then text us to pick parts."
          items={[
            {
              value: "1",
              label: "Submit your request"
            },
            {
              value: "2",
              label: "Text the founders"
            },
            {
              value: "3",
              label: "Build and ship"
            }
          ]}
          ariaLabel="Three-step order process"
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="Started by two longtime friends from Code Ninjas, Gavin Intellisano and Mason Fonseca launched System Maven after developing their computer skills in Trumbull."
          items={[
            {
              icon: "code",
              title: "Code Ninjas training",
              description: "Where both founders first developed their computer skills before launching their own venture."
            },
            {
              icon: "users",
              title: "Direct partnership",
              description: "Years of friendship let Gavin and Mason work side by side on every customer system."
            },
            {
              icon: "map-pin",
              title: "Local Trumbull roots",
              description: "Grounded in the hometown that supported them, serving nearby gamers and small businesses directly."
            }
          ]}
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Local recognition"
          title="Backed by Trumbull and the state"
          items={[
            {
              company: "Trumbull Town Hall",
              quote: "Watching the Town of Trumbull welcome System Maven at the official Town Hall ribbon-cutting ceremony in March 2025 showed how deeply our community backs these young builders.",
              name: "Imogen Carter",
              role: "Ribbon-cutting attendee",
              imageSrc: "https://img.b2bpic.net/free-photo/smiley-woman-desk-front-view_23-2149741202.jpg",
              imageAlt: "Smiley woman at desk front view",
              stats: [
                {
                  label: "Ceremony date",
                  value: "March 2025"
                },
                {
                  label: "Venue",
                  value: "Town Hall"
                }
              ]
            },
            {
              company: "Trumbull Chamber",
              quote: "With the Trumbull Chamber of Commerce and Bridgeport Regional Business Council backing their launch, System Maven gives local offices dependable tech help, repairs, and custom computers close to home.",
              name: "Kevin Okafor",
              role: "Small business owner",
              imageSrc: "https://img.b2bpic.net/free-photo/man-working-his-office-laptop_329181-16292.jpg",
              imageAlt: "Man working in his office at laptop",
              stats: [
                {
                  label: "Co-hosts",
                  value: "3 organizations"
                },
                {
                  label: "Focus",
                  value: "Small business"
                }
              ]
            },
            {
              company: "Connecticut State Senate",
              quote: "Seeing System Maven recognized at the Connecticut State Senate Chamber in May 2025 was a proud moment for everyone who has supported these student founders from the start.",
              name: "Hannah Webb",
              role: "Community supporter, Trumbull",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-woman-lifestyle-clean-urban-space_23-2149015702.jpg",
              imageAlt: "Beautiful woman lifestyle in a clean urban space",
              stats: [
                {
                  label: "Recognized",
                  value: "May 2025"
                },
                {
                  label: "Chamber",
                  value: "State Senate"
                }
              ]
            },
            {
              company: "Code Ninjas Trumbull",
              quote: "Gavin and Mason first sharpened their computer skills at Code Ninjas right here in Trumbull. Now they bring that same focus to every custom gaming PC they build.",
              name: "Jacob Price",
              role: "Parent, Trumbull",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-senior-man-holding-laptop_23-2148404319.jpg",
              imageAlt: "Modern senior man holding a laptop",
              stats: [
                {
                  label: "Founders",
                  value: "2 students"
                },
                {
                  label: "Hometown",
                  value: "Trumbull, CT"
                }
              ]
            },
            {
              company: "Trumbull Community",
              quote: "Neighbors across Trumbull trust System Maven for straightforward troubleshooting and custom gaming PCs built with real attention to detail, right here in town.",
              name: "Leah Brooks",
              role: "Gaming PC customer",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-woman-playing-computer_23-2149005224.jpg",
              imageAlt: "Medium shot woman playing on computer",
              stats: [
                {
                  label: "Core services",
                  value: "PCs & repair"
                },
                {
                  label: "Service area",
                  value: "Trumbull, CT"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Availability"
          title="When we are in"
          highlight="the workshop"
          items={[
            {
              title: "When do you work on builds and repairs?",
              description: "We work after school and on weekends so every system gets our full focus."
            },
            {
              title: "Are you available on Mondays and Wednesdays?",
              description: "No. We have school sports on Mondays and Wednesdays, so work pauses on those days."
            },
            {
              title: "How do I reach you to customize my parts?",
              description: "After you place an order at systemmaven.co and pay the service fee, you can text us directly to finalize specifications."
            },
            {
              title: "Can I message you during school hours?",
              description: "You can send a text anytime, and we will reply once classes and practice wrap up for the day."
            },
            {
              title: "Do weekends include both builds and repairs?",
              description: "Yes. Weekends give us dedicated bench time for custom assembly, diagnostics, and troubleshooting before your system ships."
            }
          ]}
          help={{
            label: "Gavin Intellisano",
            title: "Still have questions?",
            description: "Co-founder in Trumbull. Send a note using the form for a reply after school.",
            cta: {
              text: "Send a message",
              href: "#contact-dark-form-card"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/portrait-good-looking-young-man-smiling-while-doing-data-backup-laptop-working-tech-support_662251-90.jpg",
            imageAlt: "Portrait of a good-looking young man smiling while doing a data backup on a laptop and working on tech support"
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          submitText="Send message"
          successText="Thanks. Gavin and Mason will be in touch soon."
          sendingText="Sending..."
          errorText="Not sent. Please try again."
          fields={{
            name: "Name",
            email: "Email",
            company: "Company (optional)",
            message: "Build or repair details"
          }}
          placeholders={{
            name: "Your full name",
            email: "hello@example.com",
            company: "Business name, if any",
            message: "Tell us about your PC build, repair, or what you need help fixing."
          }}
          title="Message Gavin and Mason"
        />
      </div>
    </>
  );
}
