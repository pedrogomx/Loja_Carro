import React from "react";
import { Link } from "react-router-dom";
import { formatCurrency, getImageUrl, normalizeVehicleImages } from "../services/apiClient";
import { getVehicleCode, vehicleTitle } from "../utils/vehicle";
import StatusBadge from "./StatusBadge";

export default function CarCard({ vehicle, index = 0 }) {
  const images = normalizeVehicleImages(vehicle.fotos);
  const title = vehicleTitle(vehicle);
  const image = getImageUrl(images[0]);
  const whatsappHref = `https://wa.me/557935121645?text=${encodeURIComponent(
    `Olá! Tenho interesse no ${title} (${getVehicleCode(vehicle, index)}).`
  )}`;

  return (
    <article className="car-card" data-reveal>
      <div className="car-card-media">
        <img src={image} alt={title} loading="lazy" decoding="async" />
        <div className="car-card-vignette" aria-hidden="true" />
        <StatusBadge status={vehicle.destaque ? "Seleção premium" : vehicle.status || "disponivel"} />
      </div>

      <div className="car-card-body">
        <p className="car-card-code">{getVehicleCode(vehicle, index)}</p>
        <h3>{title}</h3>
        <p className="car-card-price">{formatCurrency(vehicle.preco)}</p>

        <div className="car-card-specs">
          <span>{vehicle.ano}</span>
          <span>{vehicle.combustivel}</span>
          <span>{vehicle.cambio}</span>
          <span>{Number(vehicle.quilometragem || 0).toLocaleString("pt-BR")} km</span>
        </div>

        <div className="card-actions">
          <Link className="card-detail-link" to={`/veiculo/${vehicle.id}`}>
            Ver detalhes
          </Link>
          <a className="card-wa-link" href={whatsappHref} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
