import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AboutPage from "./pages/AboutPage";
import CatalogPage from "./pages/CatalogPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import VehiclePage from "./pages/VehiclePage";

function AppLayout() {
  return (
    <div className="site-shell">
      <Header />
      <main className="page-frame">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalogo" element={<CatalogPage />} />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="/contato" element={<ContactPage />} />
          <Route path="/veiculo/:id" element={<VehiclePage />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/catalogo.html" element={<Navigate to="/catalogo" replace />} />
          <Route path="/sobre.html" element={<Navigate to="/sobre" replace />} />
          <Route path="/contato.html" element={<Navigate to="/contato" replace />} />
          <Route path="/veiculo.html" element={<Navigate to="/catalogo" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return <AppLayout />;
}
