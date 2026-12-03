import React from "react";
import { Link } from "react-router-dom";

interface LogoProps {
  /** Select the logo asset for the header or footer */
  variant?: "header" | "footer";
  /** Optional className to control size/color from the parent */
  className?: string;
  /** Alt text for accessibility/SEO */
  alt?: string;
  /** When true, wrap in a Link to home */
  linkToHome?: boolean;
}

const Logo: React.FC<LogoProps> = ({
  variant = "header",
  className,
  alt = "Sneakpeaks — Home",
  linkToHome = true,
}) => {
  const content = (
    <img
      src={variant === "footer" ? "/LOGOBRAND.png" : "/logo.png"}
      alt={alt}
      className={
        className ?? (variant === "footer" ? "h-28 w-auto" : "h-12 w-auto")
      }
    />
  );

  if (!linkToHome) return content;

  return (
    <Link
      to="/"
      aria-label="Go to homepage"
      className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CFFF04] rounded"
    >
      {content}
    </Link>
  );
};

export default Logo;
