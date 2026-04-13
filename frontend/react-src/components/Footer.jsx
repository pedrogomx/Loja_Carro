import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-title">Atlantic Multimarcas</p>
          <p className="footer-text">Há mais de 10 anos realizando sonhos sobre rodas.</p>
        </div>
        <nav className="footer-links" aria-label="Links do rodapé">
          <Link to="/">Início</Link>
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/sobre">Sobre</Link>
          <Link to="/contato">Contato</Link>
        </nav>
        <div>
          <p className="footer-text">Av. Hermes Fontes, 728 - Suíça, Aracaju - SE</p>
          <p className="footer-text">(79) 3512-1645</p>
          <p className="footer-text">Segunda a Sexta, 08:00–18:00</p>
        </div>
      </div>
      <p className="footer-copy">
        {new Date().getFullYear()} Atlantic Multimarcas. Todos os direitos reservados.
      </p>
    </footer>
  );
}
