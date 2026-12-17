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
      className="h-5 w-5 shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.56 3.57.56a1 1 0 011 1v3.5a1 1 0 01-1 1C10.61 21 3 13.39 3 4.5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.24.19 2.45.56 3.57a1 1 0 01-.24 1.02l-2.2 2.2z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.82 11.82 0 0012.1 0C5.55 0 .22 5.33.22 11.88c0 2.1.55 4.16 1.6 5.97L.12 24l6.3-1.65a11.85 11.85 0 005.68 1.45h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.23-6.15-3.47-8.44zM12.1 21.8a9.9 9.9 0 01-5.05-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.88 9.88 0 01-1.52-5.29c0-5.46 4.45-9.91 9.92-9.91 2.65 0 5.14 1.03 7.01 2.9a9.86 9.86 0 012.9 7.01c0 5.47-4.45 9.92-9.92 9.92zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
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

function FlashButton({ href, label, icon, type }) {
  return (
    <a
      href={href}
      aria-label={label}
      className={`flash-contact-button ${type} group`}
    >
      <span className="flash-icon">{icon}</span>
      <span className="flash-divider" />
      <span className="flash-label">{label}</span>
      <span className="flash-arrow">→</span>
    </a>
  );
}

export default function FloatingContactBar() {
  return (
    <>
      <style>{`
        .flash-contact-button {
          position: relative;
          isolation: isolate;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-width: 0;
          min-height: 52px;
          padding: 10px 14px;
          border-radius: 9999px;
          overflow: hidden;
          text-decoration: none;
          font-size: 14px;
          font-weight: 800;
          white-space: nowrap;
          transition: transform .25s ease, box-shadow .25s ease;
        }

        .flash-contact-button:hover {
          transform: translateY(-2px);
        }

        .flash-contact-button::before {
          content: "";
          position: absolute;
          inset: -2px;
          z-index: -1;
          background: linear-gradient(
            110deg,
            transparent 10%,
            rgba(255,255,255,.08) 30%,
            rgba(255,255,255,.95) 48%,
            rgba(255,255,255,.2) 56%,
            transparent 75%
          );
          transform: translateX(-150%);
          animation: contactFlash 3s ease-in-out infinite;
        }

        .flash-contact-button::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          z-index: -1;
        }

        .flash-call {
          color: #fff;
          background: linear-gradient(
            135deg,
            #182333,
            #66758d,
            #101722
          );
          border: 1px solid rgba(255,255,255,.85);
          box-shadow:
            0 0 8px rgba(255,255,255,.65),
            0 0 20px rgba(198,218,255,.35),
            inset 0 0 12px rgba(255,255,255,.16);
        }

        .flash-call::after {
          box-shadow: inset 0 0 10px rgba(255,255,255,.35);
        }

        .flash-whatsapp {
          color: #fff;
          background: linear-gradient(
            135deg,
            #063e20,
            #09a94e,
            #032d18
          );
          border: 1px solid rgba(116,255,176,.95);
          box-shadow:
            0 0 8px rgba(0,255,110,.7),
            0 0 22px rgba(0,255,110,.4),
            inset 0 0 12px rgba(255,255,255,.15);
        }

        .flash-whatsapp::before {
          background: linear-gradient(
            110deg,
            transparent 10%,
            rgba(255,255,255,.12) 30%,
            rgba(255,255,255,.95) 48%,
            rgba(255,255,255,.25) 56%,
            transparent 75%
          );
        }

        .flash-icon {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .flash-divider {
          width: 1px;
          height: 24px;
          background: rgba(255,255,255,.7);
        }

        .flash-label {
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .flash-arrow {
          font-size: 19px;
          line-height: 1;
          opacity: .9;
        }

        @keyframes contactFlash {
          0%, 15% {
            transform: translateX(-150%);
          }

          65%, 100% {
            transform: translateX(150%);
          }
        }

        @media (max-width: 380px) {
          .flash-contact-button {
            gap: 6px;
            min-height: 48px;
            padding: 9px 8px;
            font-size: 12px;
          }

          .flash-contact-button .flash-icon svg {
            width: 17px;
            height: 17px;
          }

          .flash-divider {
            height: 20px;
          }

          .flash-arrow {
            font-size: 16px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .flash-contact-button::before {
            animation: none;
          }

          .flash-contact-button {
            transition: none;
          }
        }
      `}</style>

      {/* Desktop Contact Dock */}
      <aside
        aria-label="Quick contact"
        className="fixed bottom-6 right-6 z-[9999] hidden items-center gap-2 rounded-full border border-white/10 bg-[#101113]/95 p-2 shadow-[0_14px_45px_rgba(0,0,0,.45)] backdrop-blur-xl md:flex"
      >
        {/* Phone Number and Email Removed */}

        <FlashButton
          href={`tel:${PHONE_LINK}`}
          label="Call Now"
          icon={<PhoneIcon />}
          type="flash-call"
        />

        <FlashButton
          href={`https://wa.me/${WHATSAPP_LINK}?text=${whatsappMessage}`}
          label="WhatsApp Us"
          icon={<WhatsAppIcon />}
          type="flash-whatsapp"
        />
      </aside>

      {/* Mobile Responsive Bottom Bar */}
      <nav
        aria-label="Mobile contact actions"
        className="fixed inset-x-0 bottom-0 z-[99999] block border-t border-white/15 bg-[#090b0e]/95 px-2.5 pt-3 shadow-[0_-8px_30px_rgba(0,0,0,.55)] backdrop-blur-xl md:hidden"
        style={{
          paddingBottom: "max(env(safe-area-inset-bottom), 10px)",
        }}
      >
        <div className="mx-auto grid w-full max-w-[500px] grid-cols-2 gap-2">
          <FlashButton
            href={`tel:${PHONE_LINK}`}
            label="Call Now"
            icon={<PhoneIcon />}
            type="flash-call"
          />

          <FlashButton
            href={`https://wa.me/${WHATSAPP_LINK}?text=${whatsappMessage}`}
            label="WhatsApp Us"
            icon={<WhatsAppIcon />}
            type="flash-whatsapp"
          />
        </div>
      </nav>
    </>
  );
}
