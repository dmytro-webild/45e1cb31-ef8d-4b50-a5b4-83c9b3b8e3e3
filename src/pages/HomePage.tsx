import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import MetricsTrayCounters from "@/components/sections/metrics/MetricsTrayCounters";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import ReviewsGrid from "@/components/sections/reviews/ReviewsGrid";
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
          title="Custom PCs, websites, and tech help"
          description="Custom computers, website creation, repairs, and hands-on tech help from two student founders in Trumbull. Always available—we message right after our classes end."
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
          title="PCs, websites, and repairs in Trumbull"
          description="Custom computers, website creation, repairs, and everyday tech help, tailored to how you play or work."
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
              description: "Every custom system and website goes through full checks before delivery.",
              value: "100%",
              valueLabel: "custom builds verified"
            },
            {
              title: "Everyday tech help",
              description: "Hands-on help with setups, software issues, slow devices, and getting things working again.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-cleaning-her-laptop-key-board_23-2149402396.jpg",
              imageAlt: "technician setting up laptop and desktop"
            },
            {
              title: "What comes included",
              description: "Practical steps for custom builds, websites, fixes, and everyday tech support.",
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
                },
                {
                  label: "Website design & launch",
                  value: "Custom"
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
              tag: "Web",
              title: "Website creation",
              description: "Clean, mobile-friendly websites built for local businesses and personal projects.",
              tags: [
                "Custom Design",
                "Mobile Ready",
                "Fast Setup",
                "Easy Updates"
              ]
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

      <div id="reviews" data-webild-section="ReviewsGrid" data-webild-section-id="ReviewsGrid-1" data-section="reviews">
        <ReviewsGrid
          className="bg-transparent"
          tag={{
            text: "Reviews",
            icon: "star"
          }}
          title="What neighbors say"
          highlight="about our work"
          description="Feedback on custom PC builds, website creation, repairs, and everyday tech help around Trumbull."
          items={[
            {
              rating: 5,
              service: "Gaming PC",
              quote: "Gavin and Mason walked me through every part so the build stayed right in budget. Cable management was super clean and it booted up ready to play.",
              name: "Daniel Morales",
              role: "Trumbull, CT"
            },
            {
              rating: 5,
              service: "Website",
              quote: "They put together a simple, mobile-friendly site for my small project and always got back to my messages right after classes ended.",
              name: "Claire Novak",
              role: "Local business owner"
            },
            {
              rating: 5,
              service: "Repair",
              quote: "My laptop was crawling and overheating every time I opened a browser. They found the issue quickly, cleaned it up, and had it running smoothly again.",
              name: "Noah Bennett",
              role: "Student, Trumbull"
            },
            {
              rating: 5,
              service: "Tech help",
              quote: "I needed help setting up a new home desktop and moving my files over without losing anything. Super patient, clear, and easy to work with.",
              name: "Rachel Kim",
              role: "Trumbull resident"
            },
            {
              rating: 5,
              service: "Gaming PC",
              quote: "Easy three-step process from sending in my request to picking parts over text. It ran cool and quiet right out of the box.",
              name: "Owen Gallagher",
              role: "Custom build customer"
            },
            {
              rating: 5,
              service: "Repair",
              quote: "Great having dependable tech help right here in town. They explained what needed replacing in plain English before doing any work.",
              name: "Maya Patel",
              role: "Parent, Trumbull"
            }
          ]}
          cta={{
            text: "Start your build",
            href: "#contact-dark-form-card"
          }}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Availability"
          title="Always ready when"
          highlight="you need us"
          items={[
            {
              title: "When are you available?",
              description: "We are always available for custom PC builds, website creation, repairs, and tech help. Reach out anytime and we will message you right after our classes end."
            },
            {
              title: "Are you available every day?",
              description: "Yes. We are always available to take on new projects and answer questions—just send a message and we will get back to you right after our classes end."
            },
            {
              title: "How do I reach you to customize my parts or website?",
              description: "After you place an order at systemmaven.co and pay the service fee, you can text us directly to finalize your PC specifications or website details."
            },
            {
              title: "Can I message you during school hours?",
              description: "Yes, send a message anytime. We are always available and will message you right after our classes end."
            },
            {
              title: "Do you handle website creation, builds, and repairs on weekends too?",
              description: "Yes. We take on custom PCs, websites, diagnostics, and troubleshooting all week, with extra hands-on time on weekends."
            }
          ]}
          help={{
            label: "Gavin Intellisano",
            title: "Still have questions?",
            description: "Co-founder in Trumbull. We are always available—send a note anytime and we will message you right after our classes end.",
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
          successText="Thanks. We are always available and will message you right after our classes end."
          sendingText="Sending..."
          errorText="Not sent. Please try again."
          fields={{
            name: "Name",
            email: "Email",
            company: "Company (optional)",
            message: "Project, build, or repair details"
          }}
          placeholders={{
            name: "Your full name",
            email: "hello@example.com",
            company: "Business name, if any",
            message: "Tell us about your PC build, website, repair, or what you need help fixing. We'll message you right after our classes end."
          }}
          email="systemmavenco@gmail.com"
          title="Message Gavin and Mason"
        />
      </div>
    </>
  );
}
