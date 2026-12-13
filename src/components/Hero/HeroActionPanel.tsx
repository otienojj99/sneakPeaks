// import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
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
    className: "bg-[#14151A] text-white",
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
    className: "bg-[#14151A] text-white",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    href: getWhatsAppUrl("Hi, I would like to know more about your products."),
    className: "bg-[#25D366] text-[#14151A]",
  },
];

/**
 * The bone panel that rises into the bottom of the hero (rounded top
 * corners, 28px). Because it matches the page background below, the hero
 * flows straight into the next section with no hard edge.
 */
const HeroActionPanel = () => {
  return (
    <div className="absolute bottom-0 inset-x-0 z-20">
      <div className="rounded-t-[28px] bg-[#F5F3EE] px-6 sm:px-10 pt-6 pb-7 sm:pt-7">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            <motion.a
              href="/shop"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#CFFF04] px-7 py-3.5 text-sm font-semibold text-[#14151A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14151A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3EE]"
            >
              Shop collection
              <ArrowRight size={16} />
            </motion.a>
            <motion.a
              href="/shop?collection=new"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-full border border-[#14151A]/20 px-7 py-3.5 text-sm font-semibold text-[#14151A] hover:bg-[#14151A]/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14151A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3EE]"
            >
              Explore sneakers
            </motion.a>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block text-xs text-[#8B8681] mr-1">
              Follow us
            </span>
            {socials.map(({ icon: Icon, label, href, className }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                target={href.startsWith("https://") ? "_blank" : undefined}
                rel={href.startsWith("https://") ? "noopener noreferrer" : undefined}
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.96 }}
                className={`flex h-12 w-12 items-center justify-center rounded-full shadow-md transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14151A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3EE] ${className}`}
              >
                <Icon size={21} aria-hidden="true" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroActionPanel;
