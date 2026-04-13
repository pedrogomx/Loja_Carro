import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import CTAButton from "./CTAButton";

export default function HeroCarousel({
  slides,
  activeIndex,
  onIndexChange,
  autoPlay = true
}) {
  useEffect(() => {
    if (!autoPlay || slides.length < 2) return undefined;
    const interval = window.setInterval(() => {
      onIndexChange((current) => (current + 1) % slides.length);
    }, 6200);

    return () => window.clearInterval(interval);
  }, [autoPlay, onIndexChange, slides.length]);

  if (!slides || slides.length === 0) return null;

  const activeSlide = slides[activeIndex] || slides[0];
  const hasMultipleSlides = slides.length > 1;
  const thumbnailSlides = Array.from({ length: 3 }, (_, index) => slides[index] || slides[0]);

  function goToPreviousSlide() {
    if (!hasMultipleSlides) return;
    onIndexChange((current) => (current - 1 + slides.length) % slides.length);
  }

  function goToNextSlide() {
    if (!hasMultipleSlides) return;
    onIndexChange((current) => (current + 1) % slides.length);
  }

  return (
    <section className="hero-carousel" data-reveal>
      <p className="hero-brand-mark">ATLANTIC MULTIMARCAS</p>
      <div className="hero-static-layer hero-static-layer-a" aria-hidden="true" />
      <div className="hero-static-layer hero-static-layer-b" aria-hidden="true" />
      <div className="hero-gradient-layer" aria-hidden="true" />

      <div className="hero-stage">
        <article className="hero-copy-minimal">
          <span className="hero-capsule">{activeSlide.label}</span>
          <p className="hero-code">{activeSlide.code}</p>
          <h1>{String(activeSlide.title || "").replace(/\n+/g, " ")}</h1>
          <div className="hero-actions">
          <CTAButton to={activeSlide.ctaLink}>Find Out More</CTAButton>
          </div>
        </article>

        <span className="hero-availability">{activeSlide.status}</span>

        <figure className="hero-car-frame">
          <img src={activeSlide.image} alt={activeSlide.title} />
        </figure>

        <button
          type="button"
          className="hero-arrow hero-arrow-left"
          onClick={goToPreviousSlide}
          aria-label="Ver carro anterior"
          disabled={!hasMultipleSlides}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15.5 5.5L9 12l6.5 6.5" />
          </svg>
        </button>

        <button
          type="button"
          className="hero-arrow hero-arrow-right"
          onClick={goToNextSlide}
          aria-label="Ver próximo carro"
          disabled={!hasMultipleSlides}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8.5 5.5L15 12l-6.5 6.5" />
          </svg>
        </button>

        <div className="hero-teaser">
          <img src={activeSlide.teaser} alt="Preview de vídeo do modelo" />
          <button type="button" aria-label="Abrir preview de vídeo">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 6l10 6-10 6z" />
            </svg>
          </button>
        </div>
      </div>

      <div className="hero-sequence-minimal">
        {thumbnailSlides.map((slide, index) => (
          <button
            key={`${slide.id || slide.code || "slide"}-${index}`}
            type="button"
            className={`${index === activeIndex ? "sequence-active" : ""} ${index >= slides.length ? "sequence-disabled" : ""}`.trim()}
            onClick={() => {
              if (index < slides.length) onIndexChange(index);
            }}
            aria-label={`Ativar carro ${index + 1}`}
            disabled={index >= slides.length}
          >
            <img src={slide.image} alt={`Miniatura ${slide.title || "carro"}`} loading="lazy" />
          </button>
        ))}
      </div>

      <nav className="hero-nav-below" aria-label="Navegação principal do showroom">
        <NavLink to="/catalogo">CATÁLOGO</NavLink>
        <NavLink to="/sobre">SERVIÇOS</NavLink>
        <NavLink to="/sobre">SOBRE NÓS</NavLink>
      </nav>
    </section>
  );
}
