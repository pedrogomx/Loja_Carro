import React from "react";

export default function ThemeController({ slides, activeIndex, onSelect }) {
  if (!slides || slides.length <= 1) return null;

  return (
    <div className="theme-controller" data-reveal>
      <div className="theme-controller-label">
        <span>Mood</span>
        <strong>{slides[activeIndex]?.theme?.name || "Atlantic"}</strong>
      </div>

      <div className="theme-controller-swatches">
        {slides.map((slide, index) => (
          <button
            key={slide.id || index}
            type="button"
            className={`theme-swatch ${index === activeIndex ? "theme-swatch-active" : ""}`}
            onClick={() => onSelect(index)}
            aria-label={`Ativar tema ${slide.theme?.name || index + 1}`}
          >
            <span style={{ background: slide.theme?.vars?.["--theme-accent"] || "#ffffff" }} />
          </button>
        ))}
      </div>
    </div>
  );
}
