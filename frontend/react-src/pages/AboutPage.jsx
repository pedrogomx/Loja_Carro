import React, { useEffect } from "react";
import { applySeo } from "../utils/seo";

const values = [
  {
    title: "Curadoria técnica",
    text: "Cada carro passa por avaliação mecânica e documental antes de entrar no estoque."
  },
  {
    title: "Atendimento humano",
    text: "A equipe orienta todo o processo, da escolha ao pós-venda."
  },
  {
    title: "Transparência total",
    text: "Informações claras sobre estado, quilometragem e condições de negócio."
  }
];

export default function AboutPage() {
  useEffect(() => {
    applySeo({
      title: "Sobre | Atlantic Multimarcas",
      description:
        "Conheça a história da Atlantic Multimarcas e nosso processo de seleção de seminovos.",
      canonicalPath: "/sobre"
    });
  }, []);

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="section-head">
          <p className="eyebrow">Sobre nós</p>
          <h1>Atlantic Multimarcas</h1>
          <p className="lead">
            Há mais de 10 anos no mercado, com foco em seminovos de qualidade e atendimento consultivo.
          </p>
        </div>

        <div className="grid-3">
          {values.map((item) => (
            <article className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
