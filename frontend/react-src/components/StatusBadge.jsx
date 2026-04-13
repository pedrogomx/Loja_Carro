import React from "react";

function normalizeStatus(value) {
  const map = {
    disponivel: "Disponivel",
    reservado: "Reservado",
    vendido: "Vendido",
    AVAILABLE: "AVAILABLE",
    RESERVED: "RESERVED",
    SOLD: "SOLD"
  };
  return map[value] || value || "Disponivel";
}

export default function StatusBadge({ status, highlight = false }) {
  const label = normalizeStatus(status);
  return (
    <span className={`status-badge ${highlight ? "status-highlight" : ""}`}>
      {label}
    </span>
  );
}
