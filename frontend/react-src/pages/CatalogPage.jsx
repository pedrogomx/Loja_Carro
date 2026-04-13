import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { apiRequest, formatCurrency, getImageUrl, normalizeVehicleImages } from "../services/apiClient";
import { applySeo } from "../utils/seo";

const brandOptions = ["Todas", "BMW", "Audi", "Mercedes", "Toyota", "Honda", "Jeep", "Volkswagen"];
const yearOptions = ["Todos", 2020, 2021, 2022, 2023, 2024, 2025, 2026];
const fuelOptions = ["Todos", "Flex", "Gasolina", "Diesel", "Elétrico", "Híbrido"];
const colorOptions = ["Todos", "Preto", "Branco", "Azul", "Cinza", "Vermelho"];
const orderOptions = [
  { value: "recentes", label: "Mais recentes" },
  { value: "preco_menor", label: "Menor preço" },
  { value: "preco_maior", label: "Maior preço" },
  { value: "menor_km", label: "Menor km" }
];

const fallbackCars = [
  {
    id: 1,
    code: "ATL-0001",
    name: "BMW 320i M Sport",
    brand: "BMW",
    year: 2023,
    fuel: "Flex",
    kmNumber: 18200,
    priceNumber: 239900,
    status: "Disponível",
    tone: "black",
    image: "/frontend/cars/catalog-black.png"
  },
  {
    id: 2,
    code: "ATL-0002",
    name: "Audi Q5 Prestige",
    brand: "Audi",
    year: 2022,
    fuel: "Gasolina",
    kmNumber: 24900,
    priceNumber: 289900,
    status: "Disponível",
    tone: "white",
    image: "/frontend/cars/catalog-white.png"
  },
  {
    id: 3,
    code: "ATL-0003",
    name: "Mercedes GLC Night Pack",
    brand: "Mercedes",
    year: 2024,
    fuel: "Híbrido",
    kmNumber: 9300,
    priceNumber: 359900,
    status: "Reservado",
    tone: "blue",
    image: "/frontend/cars/catalog-blue.png"
  }
];

function normalizeTone(input) {
  const value = String(input || "").toLowerCase();
  if (value.includes("preto") || value.includes("black")) return "black";
  if (value.includes("branco") || value.includes("white")) return "white";
  if (value.includes("azul") || value.includes("blue")) return "blue";
  if (value.includes("vermelho") || value.includes("red")) return "red";
  return "gray";
}

function toneToColorLabel(tone) {
  if (tone === "black") return "Preto";
  if (tone === "white") return "Branco";
  if (tone === "blue") return "Azul";
  if (tone === "red") return "Vermelho";
  return "Cinza";
}

function mapVehicleToCard(vehicle, index) {
  const photos = normalizeVehicleImages(vehicle?.fotos);
  const priceNumber = Number(vehicle?.preco || 0);
  const kmNumber = Number(vehicle?.quilometragem || 0);
  const tone = normalizeTone(vehicle?.cor || vehicle?.modelo || "");
  const statusRaw = String(vehicle?.status || "disponivel").toLowerCase();
  const status = statusRaw === "vendido" ? "Vendido" : statusRaw === "reservado" ? "Reservado" : "Disponível";

  return {
    id: vehicle?.id || `local-${index + 1}`,
    code: `ATL-${String(vehicle?.id || index + 1).padStart(4, "0")}`,
    name: `${vehicle?.marca || ""} ${vehicle?.modelo || ""}`.trim() || "Seminovo premium",
    brand: String(vehicle?.marca || "Atlantic"),
    year: Number(vehicle?.ano || 0),
    fuel: String(vehicle?.combustivel || "N/A"),
    kmNumber,
    priceNumber,
    status,
    tone,
    image: getImageUrl(photos[0] || ""),
    color: String(vehicle?.cor || "")
  };
}

function statusClass(status) {
  const value = String(status || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  if (value === "disponivel") return "status-pill status-ok";
  if (value === "reservado") return "status-pill status-warn";
  return "status-pill status-off";
}

function formatKm(value) {
  return `${Number(value || 0).toLocaleString("pt-BR")} km`;
}

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function CatalogPage() {
  const [selectedBrand, setSelectedBrand] = useState("Todas");
  const [selectedYear, setSelectedYear] = useState("Todos");
  const [selectedFuel, setSelectedFuel] = useState("Todos");
  const [selectedColor, setSelectedColor] = useState("Todos");
  const [selectedOrder, setSelectedOrder] = useState("recentes");
  const [cars, setCars] = useState(fallbackCars);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: fallbackCars.length,
    limit: 12
  });

  useEffect(() => {
    applySeo({
      title: "Catálogo | Atlantic Multimarcas",
      description:
        "Catálogo completo de seminovos da Atlantic Multimarcas com filtros por marca, preço, ano e combustível.",
      canonicalPath: "/catalogo"
    });
  }, []);

  useEffect(() => {
    let mounted = true;

    async function loadCatalog() {
      setLoading(true);
      setError("");
      try {
        const params = new URLSearchParams();
        params.set("status", "disponivel");
        params.set("limit", "12");
        params.set("page", String(pagination.page));
        params.set("ordenar", selectedOrder);

        if (selectedBrand !== "Todas") params.set("marca", selectedBrand);
        if (selectedYear !== "Todos") params.set("ano", String(selectedYear));
        if (selectedFuel !== "Todos") params.set("combustivel", selectedFuel);
        if (selectedColor !== "Todos") params.set("cor", selectedColor);

        const response = await apiRequest(`/api/vehicles?${params.toString()}`);
        if (!mounted) return;

        const mapped = (response.vehicles || []).map((vehicle, index) => mapVehicleToCard(vehicle, index));
        setCars(mapped);
        setPagination((prev) => ({
          ...prev,
          ...(response.pagination || prev)
        }));
      } catch (apiError) {
        if (!mounted) return;
        setError(apiError.message);
        setCars(fallbackCars);
        setPagination((prev) => ({ ...prev, total: fallbackCars.length, totalPages: 1 }));
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadCatalog();
    return () => {
      mounted = false;
    };
  }, [pagination.page, selectedBrand, selectedColor, selectedFuel, selectedOrder, selectedYear]);

  const visibleCars = useMemo(() => {
    const filtered = cars.filter((car) => {
      const matchesBrand = selectedBrand === "Todas" || car.brand === selectedBrand;
      const matchesYear = selectedYear === "Todos" || String(car.year) === String(selectedYear);
      const matchesFuel =
        selectedFuel === "Todos" || normalizeText(car.fuel) === normalizeText(selectedFuel);
      const matchesColor = selectedColor === "Todos" || toneToColorLabel(car.tone) === selectedColor;
      return matchesBrand && matchesYear && matchesFuel && matchesColor;
    });

    const sorted = [...filtered];
    if (selectedOrder === "preco_menor") {
      sorted.sort((a, b) => a.priceNumber - b.priceNumber);
    } else if (selectedOrder === "preco_maior") {
      sorted.sort((a, b) => b.priceNumber - a.priceNumber);
    } else if (selectedOrder === "menor_km") {
      sorted.sort((a, b) => a.kmNumber - b.kmNumber);
    } else {
      sorted.sort((a, b) => Number(b.id) - Number(a.id));
    }

    return sorted;
  }, [cars, selectedBrand, selectedColor, selectedFuel, selectedOrder, selectedYear]);

  const hasFiltersApplied = useMemo(() => {
    return (
      selectedBrand !== "Todas" ||
      selectedYear !== "Todos" ||
      selectedFuel !== "Todos" ||
      selectedColor !== "Todos" ||
      selectedOrder !== "recentes"
    );
  }, [selectedBrand, selectedColor, selectedFuel, selectedOrder, selectedYear]);

  function resetFilters() {
    setSelectedBrand("Todas");
    setSelectedYear("Todos");
    setSelectedFuel("Todos");
    setSelectedColor("Todos");
    setSelectedOrder("recentes");
    setPagination((prev) => ({ ...prev, page: 1 }));
  }

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="section-head section-head-row">
          <div>
            <p className="eyebrow">Catálogo Atlantic</p>
            <h1>Seminovos disponíveis</h1>
            <p className="lead">Filtre por marca, ano, combustível e faixa de preço.</p>
          </div>
          <Link to="/" className="btn btn-ghost">
            Voltar ao início
          </Link>
        </div>

        <div className="filters-grid">
          <label>
            Marca
            <select
              value={selectedBrand}
              onChange={(event) => {
                setSelectedBrand(event.target.value);
                setPagination((prev) => ({ ...prev, page: 1 }));
              }}
            >
              {brandOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label>
            Ano
            <select
              value={selectedYear}
              onChange={(event) => {
                setSelectedYear(event.target.value);
                setPagination((prev) => ({ ...prev, page: 1 }));
              }}
            >
              {yearOptions.map((item) => (
                <option key={String(item)} value={String(item)}>
                  {String(item)}
                </option>
              ))}
            </select>
          </label>

          <label>
            Combustível
            <select
              value={selectedFuel}
              onChange={(event) => {
                setSelectedFuel(event.target.value);
                setPagination((prev) => ({ ...prev, page: 1 }));
              }}
            >
              {fuelOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label>
            Cor
            <select
              value={selectedColor}
              onChange={(event) => {
                setSelectedColor(event.target.value);
                setPagination((prev) => ({ ...prev, page: 1 }));
              }}
            >
              {colorOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label>
            Ordenação
            <select
              value={selectedOrder}
              onChange={(event) => {
                setSelectedOrder(event.target.value);
                setPagination((prev) => ({ ...prev, page: 1 }));
              }}
            >
              {orderOptions.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <button type="button" className="btn btn-ghost" onClick={resetFilters}>
            Limpar filtros
          </button>
        </div>

        {loading ? <p className="notice">Carregando veículos...</p> : null}
        {error ? <p className="notice notice-error">API indisponível no momento: {error}</p> : null}

        <div className="catalog-grid">
          {!loading && visibleCars.length > 0 ? (
            visibleCars.map((car) => {
              const whatsappHref = `https://wa.me/557935121645?text=${encodeURIComponent(
                `Olá! Tenho interesse no ${car.name} (${car.code}).`
              )}`;

              return (
                <article key={car.id} className="vehicle-card">
                  <div className="vehicle-media">
                    <img src={car.image} alt={car.name} loading="lazy" />
                  </div>
                  <div className="vehicle-body">
                    <p className="vehicle-code">{car.code}</p>
                    <h3>{car.name}</h3>
                    <p className="vehicle-price">{formatCurrency(car.priceNumber)}</p>
                    <div className="vehicle-meta">
                      <span>Ano: {car.year || "-"}</span>
                      <span>Combustível: {car.fuel || "-"}</span>
                      <span>KM: {formatKm(car.kmNumber)}</span>
                      <span className={statusClass(car.status)}>{car.status}</span>
                    </div>
                    <div className="button-row">
                      <Link to={`/veiculo/${car.id}`} className="btn btn-primary btn-block">
                        Ver detalhes
                      </Link>
                      <a className="btn btn-ghost btn-block" href={whatsappHref} target="_blank" rel="noreferrer">
                        <MessageCircle size={16} />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              );
            })
          ) : !loading ? (
            <div className="empty-state">
              <p>Nenhum veículo encontrado com os filtros atuais.</p>
              <button type="button" className="btn btn-primary" onClick={resetFilters}>
                Limpar filtros
              </button>
            </div>
          ) : null}
        </div>

        {!loading && pagination.totalPages > 1 ? (
          <div className="pagination">
            {Array.from({ length: pagination.totalPages }, (_, index) => index + 1).map((page) => (
              <button
                key={`page-${page}`}
                type="button"
                className={page === pagination.page ? "page-btn active" : "page-btn"}
                onClick={() => setPagination((prev) => ({ ...prev, page }))}
              >
                {page}
              </button>
            ))}
          </div>
        ) : null}

        {hasFiltersApplied && !loading ? (
          <div className="centered-row">
            <button type="button" className="link-btn" onClick={resetFilters}>
              Limpar filtros e voltar para lista completa
            </button>
          </div>
        ) : null}
      </section>
    </div>
  );
}
