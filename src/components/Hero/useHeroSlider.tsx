// import { useEffect, useRef, useState } from "react";
// import type { HeroSlideData } from "./hero.types";

// interface UseHeroSliderReturn {
//   index: number;
//   slide: HeroSlideData;
//   goTo: (i: number) => void;
// }

// const useHeroSlider = (
//   slides: HeroSlideData[],
//   intervalMs = 6000,
// ): UseHeroSliderReturn => {
//   const [index, setIndex] = useState(0);
//   const timer = useRef<ReturnType<typeof setInterval> | null>(null);
//   useEffect(() => {
//     timer.current = setInterval(() => {
//       setIndex((prev) => (prev + 1) % slides.length);
//     }, intervalMs);
//     return () => {
//       if (timer.current) clearInterval(timer.current);
//     };
//   }, [slides.length, intervalMs]);

//   const goTo = (i: number) => {
//     setIndex(i);
//     if (timer.current) clearInterval(timer.current);
//     timer.current = setInterval(() => {
//       setIndex((prev) => (prev + 1) % slides.length);
//     }, intervalMs);
//   };

//   return { index, slide: slides[index], goTo };
// };

// export default useHeroSlider;

import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { HeroSlideData } from "./hero.types";

/** Auto-advances through slides; pauses entirely if the user prefers reduced motion. */
const useHeroSlider = (slides: HeroSlideData[], intervalMs = 6500) => {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || slides.length <= 1) return;
    const id = setTimeout(
      () => setIndex((i) => (i + 1) % slides.length),
      intervalMs,
    );
    return () => clearTimeout(id); // restarts on every index change, incl. manual goTo
  }, [index, slides.length, intervalMs, reduceMotion]);

  const goTo = useCallback((i: number) => setIndex(i), []);

  return { index, slide: slides[index], goTo };
};

export default useHeroSlider;
