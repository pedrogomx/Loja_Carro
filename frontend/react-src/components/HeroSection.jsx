import React, { useCallback, useEffect, useState } from "react";
import { useThemeController } from "../theme/ThemeContext";
import HeroCarousel from "./HeroCarousel";

export default function HeroSection({ slides }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { setThemeVars } = useThemeController();

  useEffect(() => {
    if (!slides || slides.length === 0) return;
    const nextSlide = slides[activeIndex] || slides[0];
    if (nextSlide?.theme) {
      setThemeVars(nextSlide.theme);
    }
  }, [activeIndex, setThemeVars, slides]);

  const handleChange = useCallback(
    (nextValue) => {
      if (typeof nextValue === "function") {
        setActiveIndex((current) => nextValue(current));
        return;
      }
      setActiveIndex(nextValue);
    },
    [setActiveIndex]
  );

  if (!slides || slides.length === 0) return null;

  return (
    <section className="hero-section">
      <HeroCarousel slides={slides} activeIndex={activeIndex} onIndexChange={handleChange} autoPlay />
    </section>
  );
}
