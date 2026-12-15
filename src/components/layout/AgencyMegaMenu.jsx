import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  GraduationCap,
  School,
  Dumbbell,
  Hospital,
  Stethoscope,
  Building2,
  Users,
  UserRound,
  Boxes,
  CalendarDays,
  House,
  Code2,
  Megaphone,
  Globe,
  Palette,
  ChevronRight,
} from "lucide-react";

const menuGroups = [
  {
    title: "Digital Marketing",
    subtitle: "Build your online presence",
    icon: Megaphone,
    items: [
      { name: "SEO Services", link: "/seo-services" },
      { name: "Local SEO & Google Business", link: "/agency/local-seo" },
      {
        name: "Social Media Marketing",
        link: "/agency/social-media-marketing",
      },
      { name: "Google Ads / PPC", link: "/agency/google-ads" },
      { name: "Meta Ads & Lead Generation", link: "/agency/meta-ads" },
      { name: "Content Marketing", link: "/agency/content-marketing" },
      { name: "AI Marketing & Automation", link: "/agency/ai-marketing" },
    ],
  },
  {
    title: "Website & Technology",
    subtitle: "Digital experiences that perform",
    icon: Globe,
    items: [
      { name: "Website Design", link: "/agency/website-design" },
      { name: "WordPress Development", link: "/agency/wordpress-development" },
      { name: "Shopify & eCommerce", link: "/agency/shopify-ecommerce" },
      {
        name: "Custom Website Development",
        link: "/agency/custom-website-development",
      },
      {
        name: "Mobile App Development",
        link: "/agency/mobile-app-development",
      },
      { name: "Website Maintenance", link: "/agency/website-maintenance" },
    ],
  },
  {
    title: "Creative & Growth",
    subtitle: "Make your brand memorable",
    icon: Palette,
    items: [
      {
        name: "Branding & Graphic Design",
        link: "/agency/branding-graphic-design",
      },
      { name: "Reels & Video Editing", link: "/agency/reels-video-editing" },
      { name: "Marketing Packages", link: "/agency/marketing-packages" },
      { name: "Industries We Serve", link: "/clientele#industries-we-serve" },
      { name: "Our Projects", link: "/projects#all-projects" },
    ],
  },
];

const smartSolutions = [
  { name: "School Management", slug: "school-management", icon: School },
  { name: "Gym Management", slug: "gym-management", icon: Dumbbell },
  { name: "Hospital Management", slug: "hospital-management", icon: Hospital },
  { name: "Clinic Management", slug: "clinic-management", icon: Stethoscope },
  {
    name: "College Management",
    slug: "college-management",
    icon: GraduationCap,
  },
  { name: "ERP & CRM", slug: "erp-crm", icon: Building2 },
  { name: "Customer Portals", slug: "customer-portals", icon: Users },
  { name: "Employee Management", slug: "employee-management", icon: UserRound },
  { name: "Inventory Management", slug: "inventory-management", icon: Boxes },
  { name: "Booking Systems", slug: "booking-systems", icon: CalendarDays },
  { name: "Real Estate Portals", slug: "real-estate-portals", icon: House },
  { name: "Custom Software", slug: "custom-software", icon: Code2 },
];

function AgencyMegaMenu({ onNavigate = () => {} }) {
  return (
    <div className="relative isolate max-h-[calc(100dvh-105px)] w-full overflow-x-hidden overflow-y-auto overscroll-contain rounded-[18px] border border-[#80652f]/70 border-t-[2px] border-t-[#D9AD52] bg-[#11100e] text-white shadow-[0_28px_90px_rgba(0,0,0,0.7)]">
      {/* Warm charcoal glow inspired by the Academy dropdown */}
      <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[#B98B3D]/[0.12] blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-28 -left-24 -z-10 h-72 w-72 rounded-full bg-[#8F6B2C]/[0.08] blur-[100px]" />

      {/* Warm charcoal header panel */}
      <div className="relative border-b border-[#393329] bg-gradient-to-br from-[#24221d] via-[#1c1b18] to-[#151411] px-5 py-6 sm:px-7 sm:py-7 lg:px-8">
        <div className="mb-2 flex items-center gap-2">
          <span className="h-[2px] w-7 bg-[#DDB65D]" />
          <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#E4BD61]">
            Our Expertise
          </span>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-[#FAFAF8] sm:text-2xl">
              Solutions that grow your business.
            </h2>
            <p className="mt-2 max-w-2xl text-xs leading-6 text-[#aaa69c] sm:text-sm">
              Digital strategy, technology and creative services under one roof.
            </p>
          </div>
          <div className="hidden items-center gap-2 rounded-lg border border-[#62502e]/70 bg-[#171613]/80 px-3.5 py-2.5 sm:flex">
            <Sparkles size={14} className="text-[#E4BD61]" />
            <span className="text-[10px] font-bold tracking-[0.14em] text-[#d7d0c2]">
              PREMIUM DIGITAL SOLUTIONS
            </span>
          </div>
        </div>
      </div>

      {/* Main service groups */}
      <div className="relative bg-[#11100e] px-5 py-6 sm:px-7 sm:py-7 lg:px-8">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {menuGroups.map((group) => {
            const GroupIcon = group.icon;

            return (
              <div key={group.title} className="min-w-0">
                <div className="mb-4 flex items-center gap-3 border-b border-[#39352d] pb-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#6d572e]/70 bg-gradient-to-br from-[#29251c] to-[#1b1915] text-[#E4BD61] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                    <GroupIcon size={17} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-extrabold uppercase tracking-[0.1em] text-[#f4f1e9]">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-[10px] text-[#969187]">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <div className="space-y-1">
                  {group.items.map((item) => (
                    <Link
                      key={item.name}
                      to={item.link}
                      onClick={onNavigate}
                      className="group flex min-h-10 items-center justify-between gap-3 rounded-lg border border-transparent px-2.5 py-2 text-[12px] font-medium leading-5 text-[#d2cfc8] no-underline transition-all duration-200 hover:border-[#6f592f]/50 hover:bg-gradient-to-r hover:from-[#282319] hover:to-[#1b1915] hover:text-[#F0C65E] sm:text-[13px]"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8d7139] transition-all duration-200 group-hover:h-2 group-hover:w-2 group-hover:bg-[#E4BD61]" />
                        <span>{item.name}</span>
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="shrink-0 text-[#8e8778] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#E4BD61] group-hover:opacity-100"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Smart Business Technology */}
        <div className="mt-8 border-t border-[#39352d] pt-7 sm:mt-10 sm:pt-8">
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="h-[2px] w-7 bg-[#DDB65D]" />
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#E4BD61]">
                  Smart Business Technology
                </span>
              </div>
              <h3 className="text-lg font-extrabold tracking-tight text-[#f7f4ed] sm:text-xl">
                Software & Business Solutions
              </h3>
              <p className="mt-1.5 text-xs leading-6 text-[#a19b90] sm:text-sm">
                Intelligent digital systems designed for modern businesses.
              </p>
            </div>

            <Link
              to="/agency/school-management"
              onClick={onNavigate}
              className="inline-flex min-h-10 w-fit items-center justify-center gap-2 rounded-lg border border-[#b18a42]/70 bg-gradient-to-br from-[#29251d] to-[#1a1915] px-4 py-2.5 text-xs font-bold text-[#EAC363] no-underline transition-all duration-300 hover:border-[#E4BD61] hover:from-[#d6aa48] hover:to-[#b98b32] hover:text-[#17130b]"
            >
              Explore Solutions
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {smartSolutions.map((solution) => {
              const SolutionIcon = solution.icon;

              return (
                <Link
                  key={solution.slug}
                  to={`/agency/${solution.slug}`}
                  onClick={onNavigate}
                  className="group flex min-h-[58px] min-w-0 items-center gap-3 rounded-xl border border-[#39352d] bg-gradient-to-br from-[#1d1c18] to-[#151411] p-3 no-underline shadow-[inset_0_1px_0_rgba(255,255,255,0.025)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b18a42]/80 hover:from-[#29251d] hover:to-[#1b1915] hover:shadow-[0_9px_24px_rgba(0,0,0,0.35)]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#6c552d]/60 bg-[#28241b] text-[#E4BD61] transition-all duration-300 group-hover:border-[#d8ad51] group-hover:bg-[#d8ad51] group-hover:text-[#17130b]">
                    <SolutionIcon size={16} />
                  </div>
                  <span className="min-w-0 flex-1 text-xs font-bold leading-5 text-[#e2ded5] transition-colors group-hover:text-[#F0C65E] sm:text-[13px]">
                    {solution.name}
                  </span>
                  <ChevronRight
                    size={15}
                    className="shrink-0 text-[#8e8778] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#E4BD61]"
                  />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#514329] bg-gradient-to-r from-[#24221c] via-[#1d1b17] to-[#171613] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.035)] sm:mt-9 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#6d572e]/60 bg-[#2a251b] text-[#E4BD61]">
              <Sparkles size={18} />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-[#faf8f2] sm:text-base">
                Ready to grow your business?
              </h3>
              <p className="mt-1 text-xs leading-5 text-[#a19b90]">
                Let&apos;s create your next digital success story.
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            onClick={onNavigate}
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#EAC363] to-[#D9A943] px-5 py-3 text-xs font-extrabold text-[#1b160b] no-underline shadow-[0_8px_22px_rgba(190,145,54,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#f2d17b] hover:to-[#e5b64f] sm:w-auto"
          >
            Talk to Our Team
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* Footer strip similar to Academy dropdown */}
      <div className="flex items-center gap-2 border-t border-[#39352d] bg-gradient-to-r from-[#1b1a16] to-[#151411] px-5 py-3.5 text-[11px] text-[#aaa497] sm:px-8">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E4BD61] shadow-[0_0_9px_rgba(228,189,97,0.55)]" />
        <span>Strategy, creativity and technology — all working together.</span>
      </div>
    </div>
  );
}

export default AgencyMegaMenu;
