// import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  X as XIcon,
  MessageCircle,
  Music2,
} from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa6";

const socials = [
  { icon: FaInstagram, label: "Instagram", href: "#" },
  { icon: Music2, label: "TikTok", href: "#" },
  { icon: FaFacebookF, label: "Facebook", href: "#" },
  { icon: XIcon, label: "X", href: "#" },
  { icon: MessageCircle, label: "WhatsApp", href: "#" },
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
            {socials.map(({ icon: Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                whileHover={{ y: -2 }}
                className="w-10 h-10 rounded-full border border-[#E4E0D8] bg-white flex items-center justify-center text-[#14151A] hover:border-[#14151A] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14151A]"
              >
                <Icon size={16} strokeWidth={1.75} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroActionPanel;
