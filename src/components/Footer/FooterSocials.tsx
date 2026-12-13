import React from "react";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaTiktok,
  FaXTwitter,
} from "react-icons/fa6";
import { getWhatsAppUrl } from "../../utils/whatsapp";

const socials = [
  {
    icon: FaInstagram,
    label: "Instagram",
    href: "https://www.instagram.com/sneakyfy_/?hl=en",
    className: "bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white",
  },
  {
    icon: FaTiktok,
    label: "TikTok",
    href: "https://www.tiktok.com/@sneakyfy?lang=en",
    className: "bg-[#14151A] text-white ring-1 ring-white/70",
  },
  {
    icon: FaFacebookF,
    label: "Facebook",
    href: "https://web.facebook.com/profile.php?id=61591241240337",
    className: "bg-[#1877F2] text-white",
  },
  {
    icon: FaXTwitter,
    label: "X",
    href: "#",
    className: "bg-white text-[#14151A]",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    href: getWhatsAppUrl("Hi, I would like to know more about your products."),
    className: "bg-[#25D366] text-[#14151A]",
  },
];

const FooterSocials: React.FC = () => {
  return (
    <div className="flex items-center gap-3">
      {socials.map(({ icon: Icon, label, href, className }) => (
        <motion.a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          target={href.startsWith("https://") ? "_blank" : undefined}
          rel={href.startsWith("https://") ? "noopener noreferrer" : undefined}
          whileHover={{
            y: -4,
            scale: 1.12,
            boxShadow: "0 10px 24px rgba(0,0,0,0.3)",
          }}
          whileFocus={{
            y: -4,
            scale: 1.12,
            boxShadow: "0 10px 24px rgba(0,0,0,0.3)",
          }}
          className={`flex h-12 w-12 items-center justify-center rounded-full shadow-md transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CFFF04] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14151A] ${className}`}
        >
          <Icon size={21} aria-hidden="true" />
        </motion.a>
      ))}
    </div>
  );
};

export default FooterSocials;
