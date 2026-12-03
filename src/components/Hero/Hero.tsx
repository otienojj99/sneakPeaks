// import React from "react";
// import HeroBackground from "./HeroBackground";
// import HeroDecorations from "./HeroDecorations";
// import HeroContent from "./HeroContent";
// import HeroImages from "./HeroImages";
// import HeroIndicators from "./HeroIndicators";
// import useHeroSlider from "./useHeroSlider";
// import { heroSlides, floatingBadges } from "./heroData";

// const Hero = () => {
//   const { index, slide, goTo } = useHeroSlider(heroSlides);

//   return (
//     <section className="relative w-full min-h-screen overflow-hidden font-sans">
//       <HeroBackground />
//       <HeroDecorations />

//       <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 py-24 grid md:grid-cols-2 gap-12 items-center min-h-screen">
//         <HeroContent slide={slide} />
//         <HeroImages slide={slide} badges={floatingBadges} />
//       </div>

//       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
//         <HeroIndicators
//           total={heroSlides.length}
//           active={index}
//           onSelect={goTo}
//         />
//       </div>
//     </section>
//   );
// };

// export default Hero;

// import React from "react";
import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroIndicators from "./HeroIndicators";
import HeroActionPanel from "./HeroActionPanel";
import useHeroSlider from "./useHeroSlider";
import { heroSlides } from "./heroData";

const Hero = () => {
  const { index, slide, goTo } = useHeroSlider(heroSlides);

  return (
    <section className="relative w-full min-h-[92vh] overflow-hidden font-sans">
      <HeroBackground slide={slide} />

      {/* centered copy; bottom padding leaves room for the action panel */}
      <div className="relative z-10 flex items-center justify-center min-h-[92vh] px-6 sm:px-10 pt-28 pb-56 sm:pb-44">
        <HeroContent slide={slide} />
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 bottom-44 sm:bottom-36 md:bottom-32 z-20">
        <HeroIndicators
          total={heroSlides.length}
          active={index}
          onSelect={goTo}
        />
      </div>

      <HeroActionPanel />
    </section>
  );
};

export default Hero;
