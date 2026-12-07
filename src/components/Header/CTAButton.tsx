import { Link } from "react-router-dom";

const CTAButton = () => {
  return (
    <Link
      to="/shop"
      className="shrink-0 whitespace-nowrap rounded-full bg-secondary-blaze px-3 py-2 text-sm font-body font-semibold text-white transition hover:scale-105 sm:px-4 sm:py-2 sm:text-base md:px-6 md:py-3 md:text-lg"
    >
      SHOP NOW
    </Link>
  );
};

export default CTAButton;
