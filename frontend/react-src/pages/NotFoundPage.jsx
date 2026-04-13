import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { applySeo } from "../utils/seo";

export default function NotFoundPage() {
  useEffect(() => {
    applySeo({
      title: "404 | Atlantic Multimarcas",
      description: "Página não encontrada.",
      canonicalPath: "/404"
    });
  }, []);

  return (
    <div className="page-stack">
      <section className="panel centered">
        <p className="eyebrow">404</p>
        <h1>Página não encontrada</h1>
        <p className="lead">A rota informada não existe.</p>
        <Link to="/" className="btn btn-primary">
          Voltar ao início
        </Link>
      </section>
    </div>
  );
}
