import { getPresetById, themePresets } from "../theme/themePresets";
import { getImageUrl, normalizeVehicleImages } from "../services/apiClient";

export function getVehicleCode(vehicle, index = 0) {
  const numeric = Number(vehicle?.id || index + 1);
  const padded = String(Number.isFinite(numeric) ? numeric : index + 1).padStart(4, "0");
  const suffix = ["PABL", "CUBK", "BKBL", "RGLD"][index % 4];
  return `CH-${padded}-${suffix}`;
}

export function vehicleTitle(vehicle) {
  const marca = String(vehicle?.marca || "").trim();
  const modelo = String(vehicle?.modelo || "").trim();
  return `${marca} ${modelo}`.trim() || "Seminovo premium";
}

export function buildVehicleTheme(vehicle, index = 0) {
  const candidates = ["azul", "blue", "amarelo", "gold", "dourado", "verde", "silver", "prata"];
  const source = `${vehicle?.cor || ""} ${vehicle?.modelo || ""}`.toLowerCase();

  if (source.includes(candidates[0]) || source.includes(candidates[1])) return getPresetById("oceanic");
  if (source.includes(candidates[2]) || source.includes(candidates[3]) || source.includes(candidates[4])) {
    return getPresetById("amber");
  }
  if (source.includes(candidates[5])) return getPresetById("emerald");
  if (source.includes(candidates[6]) || source.includes(candidates[7])) return getPresetById("silver");
  return themePresets[index % themePresets.length];
}

export function buildHeroSlides(vehicles, fallbacks) {
  const list = Array.isArray(vehicles) && vehicles.length > 0 ? vehicles.slice(0, 3) : [];
  if (list.length === 0) {
    return fallbacks.map((item, index) => ({
      id: `fallback-${index}`,
      code: item.code,
      title: item.title,
      subtitle: item.subtitle,
      image: item.image,
      teaser: item.teaser,
      gallery: item.gallery || [],
      label: item.label,
      status: "AVAILABLE",
      ctaLink: "/catalogo",
      theme: item.theme
    }));
  }

  return list.map((vehicle, index) => {
    const photos = normalizeVehicleImages(vehicle.fotos);
    const fallback = fallbacks[index % fallbacks.length];
    return {
      id: vehicle.id,
      code: getVehicleCode(vehicle, index),
      title: vehicleTitle(vehicle),
      subtitle: `${vehicle.ano} - ${vehicle.combustivel} - ${vehicle.cambio}`,
      image: getImageUrl(photos[0] || fallback.image),
      teaser: fallback.teaser,
      gallery: fallback.gallery || [],
      label: vehicle.destaque ? "LIMITED TO 15 PIECES" : "ATLANTIC SELECT",
      status: vehicle.status === "disponivel" ? "AVAILABLE" : String(vehicle.status || "").toUpperCase(),
      ctaLink: `/veiculo/${vehicle.id}`,
      vehicle,
      theme: buildVehicleTheme(vehicle, index)
    };
  });
}
