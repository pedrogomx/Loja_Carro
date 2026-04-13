import React from "react";
import CarCard from "./CarCard";

export default function ProductGrid({ vehicles, emptyText = "Nenhum veículo encontrado." }) {
  if (!vehicles || vehicles.length === 0) {
    return <p className="empty-state">{emptyText}</p>;
  }

  return (
    <div className="product-grid">
      {vehicles.map((vehicle, index) => (
        <CarCard key={vehicle.id || `${vehicle.marca}-${index}`} vehicle={vehicle} index={index} />
      ))}
    </div>
  );
}
