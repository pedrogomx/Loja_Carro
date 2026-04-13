import React, { useState } from "react";
import CTAButton from "./CTAButton";

const defaultFields = [
  { name: "marca", label: "Marca", type: "text", placeholder: "Ex: Toyota" },
  { name: "modelo", label: "Modelo", type: "text", placeholder: "Ex: Corolla" },
  { name: "precoMin", label: "Preço mín.", type: "number", placeholder: "R$ 50.000" },
  { name: "precoMax", label: "Preço máx.", type: "number", placeholder: "R$ 200.000" },
  {
    name: "combustivel",
    label: "Combustível",
    type: "select",
    options: ["", "Gasolina", "Flex", "Diesel", "Elétrico"]
  },
  {
    name: "cambio",
    label: "Câmbio",
    type: "select",
    options: ["", "Manual", "Automático"]
  },
  {
    name: "ordenar",
    label: "Ordenar",
    type: "select",
    options: ["recentes", "preco_menor", "preco_maior", "menor_km"]
  }
];

export default function FilterBar({
  values,
  onChange,
  onSubmit,
  onReset,
  fields = defaultFields
}) {
  const [open, setOpen] = useState(false);

  function handleFieldChange(event) {
    const { name, value } = event.target;
    onChange((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <section className="filter-wrapper" data-reveal>
      <button type="button" className="filter-mobile-toggle" onClick={() => setOpen((prev) => !prev)}>
        Filtros refinados
      </button>
      <form className={`filter-bar ${open ? "filter-open" : ""}`} onSubmit={handleSubmit}>
        {fields.map((field) => (
          <label key={field.name} className="filter-item">
            <span>{field.label}</span>
            {field.type === "select" ? (
              <select name={field.name} value={values[field.name] || ""} onChange={handleFieldChange}>
                {(field.options || []).map((option) => (
                  <option key={`${field.name}-${option || "todos"}`} value={option}>
                    {option || "Todos"}
                  </option>
                ))}
              </select>
            ) : (
              <input
                name={field.name}
                type={field.type}
                value={values[field.name] || ""}
                onChange={handleFieldChange}
                placeholder={field.placeholder || ""}
              />
            )}
          </label>
        ))}

        <div className="filter-actions">
          <CTAButton variant="primary" onClick={handleSubmit}>
            Aplicar
          </CTAButton>
          <CTAButton
            variant="ghost"
            onClick={(event) => {
              event.preventDefault();
              onReset();
            }}
          >
            Limpar
          </CTAButton>
        </div>
      </form>
    </section>
  );
}
