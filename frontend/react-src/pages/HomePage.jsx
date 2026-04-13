import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { applySeo } from "../utils/seo";

const heroCars = [
  {
    id: 1,
    name: "BMW X5 M Sport",
    code: "ATL-001",
    image: "/frontend/cars/hero-black.png",
    subtitle: "Curadoria premium com histórico validado e pronto para entrega."
  },
  {
    id: 2,
    name: "Audi Q8 Performance",
    code: "ATL-002",
    image: "/frontend/cars/hero-white.png",
    subtitle: "Acabamento refinado e condições especiais para financiamento."
  },
  {
    id: 3,
    name: "Mercedes GLC Night Pack",
    code: "ATL-003",
    image: "/frontend/cars/hero-blue.png",
    subtitle: "Seminovo selecionado com vistoria completa e suporte pós-venda."
  }
];

const highlights = [
  {
    title: "Mais de 10 anos no mercado",
    text: "Atendimento consultivo para você comprar com segurança."
  },
  {
    title: "Procedência validada",
    text: "Avaliação técnica, documental e histórico transparente."
  },
  {
    title: "Negociação sem burocracia",
    text: "Fluxo rápido para simulação, aprovação e entrega."
  }
];

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    applySeo({
      title: "Atlantic Multimarcas | Início",
      description:
        "Showroom da Atlantic Multimarcas com seminovos selecionados, atendimento consultivo e contato rápido.",
      canonicalPath: "/"
    });
  }, []);

  const activeCar = useMemo(() => heroCars[activeIndex], [activeIndex]);

  function goNext() {
    setActiveIndex((prev) => (prev + 1) % heroCars.length);
  }

  function goPrevious() {
    setActiveIndex((prev) => (prev - 1 + heroCars.length) % heroCars.length);
  }

  return (
    <div className="page-stack">
      <section className="panel hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Atlantic Multimarcas</p>
          <h1>Seminovos de qualidade para quem quer comprar bem.</h1>
          <p className="lead">
            Há mais de 10 anos realizando sonhos sobre rodas com atendimento transparente e seleção
            criteriosa.
          </p>
          <div className="button-row">
            <a className="btn btn-primary" href="/catalogo">
              Ver catálogo
            </a>
            <a
              className="btn btn-ghost"
              href="https://wa.me/557935121645"
              target="_blank"
              rel="noreferrer"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-stage">
            <button type="button" className="hero-arrow left" onClick={goPrevious} aria-label="Carro anterior">
              <ChevronLeft size={18} />
            </button>
            <img src={activeCar.image} alt={activeCar.name} className="hero-car-image" />
            <button type="button" className="hero-arrow right" onClick={goNext} aria-label="Próximo carro">
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="hero-meta">
            <p className="hero-code">{activeCar.code}</p>
            <h2>{activeCar.name}</h2>
            <p>{activeCar.subtitle}</p>
          </div>
          <div className="hero-thumbs">
            {heroCars.map((car, index) => (
              <button
                key={car.id}
                type="button"
                className={index === activeIndex ? "thumb active" : "thumb"}
                onClick={() => setActiveIndex(index)}
                aria-label={`Selecionar ${car.name}`}
              >
                <img src={car.image} alt={car.name} />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="section-head">
          <p className="eyebrow">Diferenciais</p>
          <h2>Base limpa para reconstruir o design do zero</h2>
        </div>
        <div className="grid-3">
          {highlights.map((item) => (
            <article key={item.title} className="card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel contact-panel">
        <div>
          <p className="eyebrow">Contato</p>
          <h2>Visite a Atlantic Multimarcas</h2>
          <p className="lead">Av. Hermes Fontes, 728 - Suíça, Aracaju - SE, 49050-000</p>
          <p className="lead">(79) 3512-1645 | Segunda a Sexta, 08:00–18:00</p>
        </div>
        <a className="btn btn-primary" href="/contato">
          Abrir página de contato
        </a>
      </section>
    </div>
  );
}
