import React from "react";

const PHONE_DISPLAY = "+91 74155 67377";
const PHONE_LINK = "+917415567377";
const WHATSAPP_LINK = "917415567377";
const EMAIL = "info@prdigitalmarketing.com";

const whatsappMessage = encodeURIComponent(
  "Hello PR Digital Marketing Agency, I would like to know more about your services.",
);

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-[18px] w-[18px]"
      fill="none"
    >
      <path
        d="M5.2 3.8h3.1l1.5 4-2 1.6a15.2 15.2 0 0 0 6.8 6.8l1.6-2 4 1.5v3.1c0 .8-.7 1.5-1.5 1.5C10 20.3 3.7 14 3.7 5.3c0-.8.7-1.5 1.5-1.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-[19px] w-[19px]"
      fill="none"
    >
      <path
        d="M20 11.7a8.1 8.1 0 0 1-11.9 7.1L4 20l1.2-4A8.1 8.1 0 1 1 20 11.7Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 8.3c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 2 .3.2.5.2.7 0l.7-.8c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1-.6 1.3-.4.4-1 .6-1.6.5-1-.1-2.3-.8-3.6-2-1.3-1.2-2.1-2.5-2.3-3.5-.1-.7.1-1.3.5-1.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-[17px] w-[17px]"
      fill="none"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2.2"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="m4 7 8 6 8-6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ActionLink({ href, label, icon, kind }) {
  const isWhatsApp = kind === "whatsapp";

  return (
    <a
      href={href}
      aria-label={label}
      className={[
        "group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-5",
        "text-[13px] font-bold tracking-[.01em] shadow-[0_5px_18px_rgba(0,0,0,.18)]",
        "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_9px_26px_rgba(0,0,0,.28)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C66F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111]",
        isWhatsApp
          ? "bg-[#20C875] text-[#062014] hover:bg-[#39dc8b]"
          : "bg-gradient-to-r from-[#F2D47F] to-[#D7AE50] text-[#191408] hover:brightness-105",
      ].join(" ")}
    >
      <span className="transition-transform duration-200 group-hover:scale-110">
        {icon}
      </span>
      <span>{label}</span>
    </a>
  );
}

export default function FloatingContactBar() {
  return (
    <>
      {/* Desktop: compact floating contact dock, fixed to the viewport */}
      <aside
        aria-label="Quick contact"
        className="fixed bottom-7 right-7 z-[90] hidden items-center gap-2 rounded-full border border-white/10 bg-[#101113]/90 p-2 shadow-[0_14px_45px_rgba(0,0,0,.38)] backdrop-blur-xl md:flex"
      >
        <span className="ml-3 mr-1 hidden flex-col lg:flex">
          <span className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#E7C36E]">
            Connect with us
          </span>
          <span className="mt-0.5 text-[10px] text-white/55">
            {PHONE_DISPLAY}
          </span>
        </span>

        <ActionLink
          href={`tel:${PHONE_LINK}`}
          label="Call Now"
          icon={<PhoneIcon />}
          kind="call"
        />
        <ActionLink
          href={`https://wa.me/${WHATSAPP_LINK}?text=${whatsappMessage}`}
          label="WhatsApp"
          icon={<WhatsAppIcon />}
          kind="whatsapp"
        />

        <a
          href={`mailto:${EMAIL}`}
          aria-label={`Email ${EMAIL}`}
          title={EMAIL}
          className="mr-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[.07] text-white/75 transition hover:border-[#E7C36E]/50 hover:bg-white/[.13] hover:text-[#E7C36E]"
        >
          <MailIcon />
        </a>
      </aside>

      {/* Mobile: fixed bottom bar; stays visible while the page scrolls */}
      <nav
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-[90] border-t border-[#D8B45D]/25 bg-[#101113]/95 px-3 pt-2.5 shadow-[0_-10px_32px_rgba(0,0,0,.32)] backdrop-blur-xl md:hidden"
        style={{ paddingBottom: "max(env(safe-area-inset-bottom), 10px)" }}
      >
        <div className="mx-auto grid max-w-xl grid-cols-2 gap-2">
          <a
            href={`tel:${PHONE_LINK}`}
            className="flex min-h-[49px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F2D47F] to-[#D7AE50] px-3 text-[12px] font-extrabold text-[#191408] shadow-lg transition active:scale-[.98]"
          >
            <PhoneIcon />
            <span>Call Now</span>
          </a>
          <a
            href={`https://wa.me/${WHATSAPP_LINK}?text=${whatsappMessage}`}
            className="flex min-h-[49px] items-center justify-center gap-2 rounded-full bg-[#20C875] px-3 text-[12px] font-extrabold text-[#062014] shadow-lg transition active:scale-[.98]"
          >
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </a>
        </div>
        <a
          href={`mailto:${EMAIL}`}
          className="mx-auto mt-1.5 flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-medium text-white/60 transition hover:text-[#E7C36E]"
        >
          <MailIcon />
          <span>{EMAIL}</span>
        </a>
      </nav>
    </>
  );
}
