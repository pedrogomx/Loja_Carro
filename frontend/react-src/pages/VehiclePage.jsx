import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { apiRequest, formatCurrency, getImageUrl, normalizeVehicleImages } from "../services/apiClient";
import { applySeo } from "../utils/seo";

function vehicleTitle(vehicle) {
  return `${vehicle?.marca || ""} ${vehicle?.modelo || ""}`.trim() || "Veículo";
}

export default function VehiclePage() {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activePhoto, setActivePhoto] = useState("");
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("");
  const [formValues, setFormValues] = useState({
    nome: "",
    email: "",
    telefone: "",
    mensagem: ""
  });

  useEffect(() => {
    let mounted = true;

    async function loadVehicle() {
      setLoading(true);
      setError("");
      try {
        const response = await apiRequest(`/api/vehicles/${id}`);
        if (!mounted) return;
        const found = response.vehicle;
        const photos = normalizeVehicleImages(found?.fotos).map((item) => getImageUrl(item));
        setVehicle(found);
        setSimilar(response.similar || []);
        setActivePhoto(photos[0] || "/images/placeholder.svg");
        setFormValues((prev) => ({
          ...prev,
          mensagem: `Olá, tenho interesse no ${vehicleTitle(found)} (${found?.ano || "-"})`
        }));
      } catch (apiError) {
        if (!mounted) return;
        setError(apiError.message);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadVehicle();
    return () => {
      mounted = false;
    };
  }, [id]);

  useEffect(() => {
    if (!vehicle) return;
    const images = normalizeVehicleImages(vehicle.fotos).map((item) => getImageUrl(item));
    applySeo({
      title: `${vehicleTitle(vehicle)} | Atlantic Multimarcas`,
      description: `Detalhes completos de ${vehicleTitle(vehicle)} com contato direto para proposta.`,
      canonicalPath: `/veiculo/${vehicle.id}`,
      ogImage: images[0] || "/images/placeholder.svg"
    });
  }, [vehicle]);

  const photos = useMemo(() => {
    if (!vehicle) return [];
    const list = normalizeVehicleImages(vehicle.fotos).map((item) => getImageUrl(item));
    return list.length ? list : ["/images/placeholder.svg"];
  }, [vehicle]);

  const whatsappHref = useMemo(() => {
    if (!vehicle) return "https://wa.me/557935121645";
    const text = `Olá! Tenho interesse no ${vehicleTitle(vehicle)} (${vehicle.ano}) por ${formatCurrency(vehicle.preco)}.`;
    return `https://wa.me/557935121645?text=${encodeURIComponent(text)}`;
  }, [vehicle]);

  async function submitInterest(event) {
    event.preventDefault();
    setFeedback("");
    setFeedbackType("");

    if (String(formValues.nome).trim().length < 2) {
      setFeedback("Informe seu nome.");
      setFeedbackType("error");
      return;
    }

    if (String(formValues.telefone).trim().length < 8) {
      setFeedback("Informe um telefone válido.");
      setFeedbackType("error");
      return;
    }

    try {
      const payload = { ...formValues, veiculo_id: vehicle.id };
      const result = await apiRequest("/api/contact", {
        method: "POST",
        body: payload
      });
      setFeedback(result.message || "Interesse enviado com sucesso.");
      setFeedbackType("success");
      setFormValues({
        nome: "",
        email: "",
        telefone: "",
        mensagem: `Olá, tenho interesse no ${vehicleTitle(vehicle)} (${vehicle?.ano || "-"})`
      });
    } catch (apiError) {
      setFeedback(apiError.message);
      setFeedbackType("error");
    }
  }

  if (loading) {
    return (
      <div className="page-stack">
        <section className="panel">
          <p className="notice">Carregando detalhes do veículo...</p>
        </section>
      </div>
    );
  }

  if (!vehicle || error) {
    return (
      <div className="page-stack">
        <section className="panel">
          <p className="notice notice-error">Não foi possível carregar o veículo: {error || "não encontrado"}.</p>
          <Link to="/catalogo" className="btn btn-primary">
            Voltar ao catálogo
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="section-head">
          <p className="eyebrow">Detalhes do veículo</p>
          <h1>{vehicleTitle(vehicle)}</h1>
          <p className="lead">
            {vehicle.ano} | {vehicle.combustivel} | {vehicle.cambio}
          </p>
        </div>

        <div className="vehicle-layout">
          <article className="card">
            <div className="vehicle-main">
              <img src={activePhoto || photos[0]} alt={vehicleTitle(vehicle)} />
            </div>
            <div className="thumb-row">
              {photos.map((photo) => (
                <button
                  key={photo}
                  type="button"
                  className={photo === activePhoto ? "thumb active" : "thumb"}
                  onClick={() => setActivePhoto(photo)}
                >
                  <img src={photo} alt="Miniatura do veículo" loading="lazy" />
                </button>
              ))}
            </div>
            <p className="lead">{vehicle.descricao || "Veículo premium com procedência validada pela Atlantic."}</p>
          </article>

          <article className="form-panel">
            <h2 className="vehicle-price">{formatCurrency(vehicle.preco)}</h2>
            <div className="vehicle-meta">
              <span>Marca: {vehicle.marca || "-"}</span>
              <span>Modelo: {vehicle.modelo || "-"}</span>
              <span>Ano: {vehicle.ano || "-"}</span>
              <span>Cor: {vehicle.cor || "-"}</span>
              <span>Câmbio: {vehicle.cambio || "-"}</span>
              <span>Combustível: {vehicle.combustivel || "-"}</span>
              <span>KM: {Number(vehicle.quilometragem || 0).toLocaleString("pt-BR")} km</span>
              <span>Status: {vehicle.status || "-"}</span>
            </div>

            <div className="button-row">
              <a className="btn btn-primary btn-block" href={whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle size={16} />
                WhatsApp
              </a>
              <Link className="btn btn-ghost btn-block" to="/contato">
                Agendar visita
              </Link>
            </div>

            <form onSubmit={submitInterest}>
              <label>
                Nome
                <input
                  type="text"
                  value={formValues.nome}
                  onChange={(event) => setFormValues((prev) => ({ ...prev, nome: event.target.value }))}
                  required
                />
              </label>
              <label>
                Telefone
                <input
                  type="text"
                  value={formValues.telefone}
                  onChange={(event) => setFormValues((prev) => ({ ...prev, telefone: event.target.value }))}
                  required
                />
              </label>
              <label>
                Email (opcional)
                <input
                  type="email"
                  value={formValues.email}
                  onChange={(event) => setFormValues((prev) => ({ ...prev, email: event.target.value }))}
                />
              </label>
              <label>
                Mensagem
                <textarea
                  rows="4"
                  value={formValues.mensagem}
                  onChange={(event) => setFormValues((prev) => ({ ...prev, mensagem: event.target.value }))}
                />
              </label>
              <button type="submit" className="btn btn-primary">
                Enviar interesse
              </button>
            </form>

            {feedback ? (
              <p className={feedbackType === "success" ? "feedback feedback-success" : "feedback feedback-error"}>
                {feedback}
              </p>
            ) : null}
          </article>
        </div>
      </section>

      <section className="panel">
        <div className="section-head">
          <p className="eyebrow">Sugestões</p>
          <h2>Veículos similares</h2>
        </div>
        <div className="catalog-grid">
          {similar.length > 0 ? (
            similar.map((item, index) => {
              const image = getImageUrl(normalizeVehicleImages(item.fotos)[0] || "");
              return (
                <article key={item.id || `similar-${index}`} className="vehicle-card">
                  <div className="vehicle-media">
                    <img src={image} alt={vehicleTitle(item)} loading="lazy" />
                  </div>
                  <div className="vehicle-body">
                    <h3>{vehicleTitle(item)}</h3>
                    <p className="vehicle-price">{formatCurrency(item.preco)}</p>
                    <Link to={`/veiculo/${item.id}`} className="btn btn-ghost btn-block">
                      Ver detalhes
                    </Link>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="empty-state">
              <p>Não há veículos similares no momento.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
