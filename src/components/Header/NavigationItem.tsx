import { Link, useLocation } from "react-router-dom";

interface NavigationItemProps {
  label: string;
  to?: string;
  href: string;
}

const NavigationItem = ({ label, to, href }: NavigationItemProps) => {
  const location = useLocation();

  if (href) {
    return (
      <a
        href={href}
        className="text-sm font-medium text-[#14151A] hover:opacity-70 transition-opacity"
      >
        {label}
      </a>
    );
  }

  const isActive =
    to === "/"
      ? location.pathname === "/"
      : location.pathname === to?.split("?")[0];

  return (
    <Link
      to={to!}
      className={[
        "text-sm font-medium transition-opacity hover:opacity-70",
        isActive ? "text-[#14151A]" : "text-[#14151A]/80",
      ].join(" ")}
    >
      {label}
    </Link>
  );
};

export default NavigationItem;
