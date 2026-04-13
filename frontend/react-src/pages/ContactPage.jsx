import React, { useEffect, useState } from "react";
import { apiRequest } from "../services/apiClient";
import { applySeo } from "../utils/seo";

const initialForm = {
  nome: "",
  email: "",
  telefone: "",
  mensagem: ""
};

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("");

  useEffect(() => {
    applySeo({
      title: "Contato | Atlantic Multimarcas",
      description:
        "Fale com a equipe Atlantic Multimarcas para tirar dúvidas, solicitar proposta ou agendar visita.",
      canonicalPath: "/contato"
    });
  }, []);

  async function submitForm(event) {
    event.preventDefault();
    setFeedback("");
    setFeedbackType("");

    if (String(form.nome).trim().length < 2) {
      setFeedback("Informe seu nome.");
      setFeedbackType("error");
      return;
    }

    if (String(form.mensagem).trim().length < 10) {
      setFeedback("A mensagem precisa ter pelo menos 10 caracteres.");
      setFeedbackType("error");
      return;
    }

    try {
      setSending(true);
      const result = await apiRequest("/api/contact", {
        method: "POST",
        body: form
      });
      setFeedback(result.message || "Mensagem enviada com sucesso.");
      setFeedbackType("success");
      setForm(initialForm);
    } catch (apiError) {
      setFeedback(apiError.message);
      setFeedbackType("error");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="section-head">
          <p className="eyebrow">Contato</p>
          <h1>Fale com a Atlantic Multimarcas</h1>
          <p className="lead">Atendimento de segunda a sexta, das 08:00 às 18:00.</p>
        </div>

        <div className="contact-grid">
          <form className="form-panel" onSubmit={submitForm}>
            <label>
              Nome
              <input
                type="text"
                value={form.nome}
                onChange={(event) => setForm((prev) => ({ ...prev, nome: event.target.value }))}
                required
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={form.email}
                onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                required
              />
            </label>
            <label>
              Telefone
              <input
                type="text"
                value={form.telefone}
                onChange={(event) => setForm((prev) => ({ ...prev, telefone: event.target.value }))}
              />
            </label>
            <label>
              Mensagem
              <textarea
                rows="5"
                value={form.mensagem}
                onChange={(event) => setForm((prev) => ({ ...prev, mensagem: event.target.value }))}
                required
              />
            </label>

            <button type="submit" className="btn btn-primary" disabled={sending}>
              {sending ? "Enviando..." : "Enviar mensagem"}
            </button>

            {feedback ? (
              <p className={feedbackType === "success" ? "feedback feedback-success" : "feedback feedback-error"}>
                {feedback}
              </p>
            ) : null}
          </form>

          <aside className="card">
            <h3>Informações da loja</h3>
            <p>Atlantic Multimarcas</p>
            <p>Av. Hermes Fontes, 728 - Suíça, Aracaju - SE, 49050-000</p>
            <p>(79) 3512-1645</p>
            <p>Segunda a Sexta, 08:00–18:00</p>
            <a
              className="btn btn-ghost"
              href="https://wa.me/557935121645"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp direto
            </a>
            <div className="map-wrap">
              <iframe
                title="Mapa Atlantic Multimarcas"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Av.+Hermes+Fontes,+728,+Aracaju,+SE&output=embed"
              />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
