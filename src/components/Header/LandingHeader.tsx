import Logo from "./Logo";
import Navigation from "./Navigation";
import CTAButton from "./CTAButton";
import MobileMenu from "./MobileMenu";

const LandingHeader = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[#fff] backdrop:blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4">
        <Logo />

        <Navigation />

        <div className="flex items-center gap-2 sm:gap-4">
          <CTAButton />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
};

export default LandingHeader;
