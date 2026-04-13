(function initAdminPanel() {
  const loginSection = document.getElementById("loginSection");
  const adminPanel = document.getElementById("adminPanel");
  const loginForm = document.getElementById("loginForm");
  const loginFeedback = document.getElementById("loginFeedback");
  const logoutBtn = document.getElementById("logoutBtn");
  const forgotForm = document.getElementById("forgotForm");
  const resetForm = document.getElementById("resetForm");
  const recoveryFeedback = document.getElementById("recoveryFeedback");
  const fuelChart = document.getElementById("fuelChart");
  const vehiclesTableBody = document.getElementById("vehiclesTableBody");
  const tableFeedback = document.getElementById("tableFeedback");
  const vehicleForm = document.getElementById("vehicleForm");
  const vehicleFormTitle = document.getElementById("vehicleFormTitle");
  const vehicleFormFeedback = document.getElementById("vehicleFormFeedback");
  const cancelEditBtn = document.getElementById("cancelEditBtn");
  const imageUploadInput = document.getElementById("imageUploadInput");
  const imagePreview = document.getElementById("imagePreview");
  const adminSearchForm = document.getElementById("adminSearchForm");

  if (!loginSection || !adminPanel) return;

  const state = {
    vehicles: [],
    selectedFiles: [],
    selectedPreviewUrls: [],
    editingVehicleId: null,
    editingVehiclePhotos: [],
    filters: {
      search: "",
      status: ""
    }
  };

  function showLogin() {
    loginSection.style.display = "block";
    adminPanel.style.display = "none";
  }

  function showPanel() {
    loginSection.style.display = "none";
    adminPanel.style.display = "block";
  }

  function setFeedback(element, message, type = "") {
    if (!element) return;
    element.textContent = message;
    element.className = `feedback ${type}`.trim();
  }

  function normalizeCommaUrls(raw) {
    return String(raw || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function resetVehicleForm() {
    vehicleForm.reset();
    clearSelectedPreviewUrls();
    state.selectedFiles = [];
    state.selectedPreviewUrls = [];
    state.editingVehicleId = null;
    state.editingVehiclePhotos = [];
    renderPhotoManager();
    if (imageUploadInput) imageUploadInput.value = "";
    vehicleFormTitle.textContent = "Adicionar veiculo";
    setFeedback(vehicleFormFeedback, "");
  }

  function clearSelectedPreviewUrls() {
    state.selectedPreviewUrls.forEach((url) => {
      try {
        URL.revokeObjectURL(url);
      } catch (_) {
        // ignore revoke errors
      }
    });
    state.selectedPreviewUrls = [];
  }

  function renderPhotoManager() {
    clearSelectedPreviewUrls();

    const existingPhotos = state.editingVehiclePhotos
      .map((url, index) =>
        `
        <article class="preview-item">
          <button
            type="button"
            class="preview-remove"
            data-remove-existing-index="${index}"
            aria-label="Remover foto atual ${index + 1}"
          >
            &times;
          </button>
          <img src="${AppAPI.escapeHtml(url)}" alt="Foto atual ${index + 1}" loading="lazy" />
          <p class="preview-caption">Atual</p>
        </article>
      `
      )
      .join("");

    const newPhotos = state.selectedFiles
      .map((file, index) => {
        const objectUrl = URL.createObjectURL(file);
        state.selectedPreviewUrls.push(objectUrl);
        return `
          <article class="preview-item preview-item-new">
            <button
              type="button"
              class="preview-remove"
              data-remove-selected-index="${index}"
              aria-label="Remover nova foto ${index + 1}"
            >
              &times;
            </button>
            <img src="${objectUrl}" alt="${AppAPI.escapeHtml(file.name)}" loading="lazy" />
            <p class="preview-caption">Nova</p>
          </article>
        `;
      })
      .join("");

    const hasPhotos = existingPhotos || newPhotos;
    imagePreview.innerHTML = hasPhotos
      ? `${existingPhotos}${newPhotos}`
      : '<p class="preview-empty">Nenhuma foto selecionada no momento.</p>';
  }

  async function uploadImages() {
    if (state.selectedFiles.length === 0) return [];

    const formData = new FormData();
    state.selectedFiles.forEach((file) => formData.append("imagens", file));

    const response = await AppAPI.request("/api/uploads", {
      method: "POST",
      body: formData
    });

    return response.urls || [];
  }

  function fillDashboardStats(summary, byFuel) {
    document.getElementById("statTotal").textContent = Number(summary.total || 0).toLocaleString("pt-BR");
    document.getElementById("statDisponiveis").textContent = Number(summary.disponiveis || 0).toLocaleString("pt-BR");
    document.getElementById("statReservados").textContent = Number(summary.reservados || 0).toLocaleString("pt-BR");
    document.getElementById("statVendidos").textContent = Number(summary.vendidos || 0).toLocaleString("pt-BR");

    const maxFuel = Math.max(...byFuel.map((item) => Number(item.total || 0)), 1);
    fuelChart.innerHTML = byFuel
      .map((item) => {
        const widthPercent = (Number(item.total || 0) / maxFuel) * 100;
        return `
          <div class="fuel-row">
            <span>${AppAPI.escapeHtml(item.combustivel || "N/A")}</span>
            <div class="fuel-bar" style="width: ${Math.max(widthPercent, 8)}%;"></div>
            <strong>${Number(item.total || 0)}</strong>
          </div>
        `;
      })
      .join("");
  }

  function renderVehiclesTable() {
    if (state.vehicles.length === 0) {
      vehiclesTableBody.innerHTML = `
        <tr>
          <td colspan="7">Nenhum veículo encontrado.</td>
        </tr>
      `;
      return;
    }

    vehiclesTableBody.innerHTML = state.vehicles
      .map(
        (vehicle) => `
          <tr>
            <td>${vehicle.id}</td>
            <td>${AppAPI.escapeHtml(vehicle.marca)} ${AppAPI.escapeHtml(vehicle.modelo)}</td>
            <td>${vehicle.ano}</td>
            <td>${AppAPI.formatCurrency(vehicle.preco)}</td>
            <td>${AppAPI.escapeHtml(vehicle.status)}</td>
            <td>${vehicle.destaque ? "Sim" : "Não"}</td>
            <td>
              <div class="action-buttons">
                <button data-action="edit" data-id="${vehicle.id}">Editar</button>
                <button data-action="toggleHighlight" data-id="${vehicle.id}">
                  ${vehicle.destaque ? "Remover destaque" : "Destacar"}
                </button>
                <button data-action="markSold" data-id="${vehicle.id}">Marcar vendido</button>
                <button data-action="delete" data-id="${vehicle.id}">Excluir</button>
              </div>
            </td>
          </tr>
        `
      )
      .join("");
  }

  async function loadDashboard() {
    try {
      const response = await AppAPI.request("/api/admin/dashboard");
      fillDashboardStats(response.summary || {}, response.byFuel || []);
    } catch (error) {
      setFeedback(tableFeedback, `Falha ao carregar dashboard: ${error.message}`, "error");
    }
  }

  async function loadVehicles() {
    const params = new URLSearchParams({
      page: "1",
      limit: "50",
      ordenar: "recentes"
    });

    if (state.filters.search) params.set("search", state.filters.search);
    if (state.filters.status) params.set("status", state.filters.status);

    try {
      const response = await AppAPI.request(`/api/vehicles?${params.toString()}`);
      state.vehicles = response.vehicles || [];
      renderVehiclesTable();
      setFeedback(tableFeedback, `${state.vehicles.length} veículo(s) carregado(s).`);
    } catch (error) {
      setFeedback(tableFeedback, `Falha ao carregar veículos: ${error.message}`, "error");
      vehiclesTableBody.innerHTML = '<tr><td colspan="7">Erro ao carregar tabela.</td></tr>';
    }
  }

  function startEditing(vehicle) {
    if (!vehicle) return;

    clearSelectedPreviewUrls();
    state.editingVehicleId = vehicle.id;
    state.editingVehiclePhotos = Array.isArray(vehicle.fotos) ? vehicle.fotos : [];
    state.selectedFiles = [];
    state.selectedPreviewUrls = [];
    vehicleFormTitle.textContent = `Editar veiculo #${vehicle.id}`;

    vehicleForm.elements.id.value = String(vehicle.id);
    vehicleForm.elements.marca.value = vehicle.marca || "";
    vehicleForm.elements.modelo.value = vehicle.modelo || "";
    vehicleForm.elements.ano.value = vehicle.ano || "";
    vehicleForm.elements.preco.value = vehicle.preco || "";
    vehicleForm.elements.quilometragem.value = vehicle.quilometragem || 0;
    vehicleForm.elements.cor.value = vehicle.cor || "";
    vehicleForm.elements.combustivel.value = vehicle.combustivel || "Flex";
    vehicleForm.elements.cambio.value = vehicle.cambio || "Manual";
    vehicleForm.elements.status.value = vehicle.status || "disponivel";
    vehicleForm.elements.destaque.checked = Boolean(vehicle.destaque);
    vehicleForm.elements.descricao.value = vehicle.descricao || "";
    vehicleForm.elements.fotosExtras.value = "";
    renderPhotoManager();
    if (imageUploadInput) imageUploadInput.value = "";
    setFeedback(vehicleFormFeedback, "Editando veiculo. Salve para confirmar alteracoes.");
  }

  async function handleVehicleAction(action, vehicleId) {
    const vehicle = state.vehicles.find((item) => Number(item.id) === Number(vehicleId));
    if (!vehicle) return;

    try {
      if (action === "edit") {
        startEditing(vehicle);
        window.scrollTo({ top: 400, behavior: "smooth" });
        return;
      }

      if (action === "delete") {
        if (!window.confirm(`Excluir ${vehicle.marca} ${vehicle.modelo}?`)) return;
        await AppAPI.request(`/api/vehicles/${vehicle.id}`, { method: "DELETE" });
      }

      if (action === "toggleHighlight") {
        await AppAPI.request(`/api/vehicles/${vehicle.id}`, {
          method: "PATCH",
          body: { destaque: !vehicle.destaque }
        });
      }

      if (action === "markSold") {
        await AppAPI.request(`/api/vehicles/${vehicle.id}`, {
          method: "PATCH",
          body: { status: "vendido" }
        });
      }

      await Promise.all([loadDashboard(), loadVehicles()]);
      setFeedback(tableFeedback, "Ação aplicada com sucesso.", "success");
    } catch (error) {
      setFeedback(tableFeedback, error.message, "error");
    }
  }

  async function checkSession() {
    try {
      await AppAPI.request("/api/auth/me");
      showPanel();
      await Promise.all([loadDashboard(), loadVehicles()]);
    } catch (error) {
      showLogin();
    }
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(loginForm).entries());
      setFeedback(loginFeedback, "Validando...");

      try {
        const response = await AppAPI.request("/api/auth/login", {
          method: "POST",
          body: payload
        });
        setFeedback(loginFeedback, response.message, "success");
        showPanel();
        await Promise.all([loadDashboard(), loadVehicles()]);
      } catch (error) {
        setFeedback(loginFeedback, error.message, "error");
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      try {
        await AppAPI.request("/api/auth/logout", { method: "POST" });
      } catch (error) {
        console.error(error);
      }
      showLogin();
    });
  }

  if (forgotForm) {
    forgotForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(forgotForm).entries());
      setFeedback(recoveryFeedback, "Gerando token...");

      try {
        const response = await AppAPI.request("/api/auth/forgot-password", {
          method: "POST",
          body: payload
        });
        const tokenText = response.resetToken ? ` Token local: ${response.resetToken}` : "";
        setFeedback(recoveryFeedback, `${response.message}${tokenText}`, "success");
      } catch (error) {
        setFeedback(recoveryFeedback, error.message, "error");
      }
    });
  }

  if (resetForm) {
    resetForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(resetForm).entries());
      setFeedback(recoveryFeedback, "Atualizando senha...");

      try {
        const response = await AppAPI.request("/api/auth/reset-password", {
          method: "POST",
          body: payload
        });
        setFeedback(recoveryFeedback, response.message, "success");
        resetForm.reset();
      } catch (error) {
        setFeedback(recoveryFeedback, error.message, "error");
      }
    });
  }

  if (imageUploadInput) {
    imageUploadInput.addEventListener("change", (event) => {
      state.selectedFiles = Array.from(event.target.files || []);
      renderPhotoManager();
    });
  }

  if (imagePreview) {
    imagePreview.addEventListener("click", (event) => {
      const removeExistingBtn = event.target.closest("[data-remove-existing-index]");
      if (removeExistingBtn) {
        const index = Number(removeExistingBtn.dataset.removeExistingIndex);
        if (Number.isInteger(index) && index >= 0) {
          state.editingVehiclePhotos.splice(index, 1);
          renderPhotoManager();
        }
        return;
      }

      const removeSelectedBtn = event.target.closest("[data-remove-selected-index]");
      if (removeSelectedBtn) {
        const index = Number(removeSelectedBtn.dataset.removeSelectedIndex);
        if (Number.isInteger(index) && index >= 0) {
          state.selectedFiles.splice(index, 1);
          renderPhotoManager();
        }
      }
    });
  }

  if (cancelEditBtn) {
    cancelEditBtn.addEventListener("click", resetVehicleForm);
  }

  if (vehicleForm) {
    vehicleForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const payload = Object.fromEntries(new FormData(vehicleForm).entries());
      payload.destaque = vehicleForm.elements.destaque.checked;
      payload.ano = Number(payload.ano);
      payload.preco = Number(payload.preco);
      payload.quilometragem = Number(payload.quilometragem || 0);

      if (!payload.marca || !payload.modelo || !payload.ano || !payload.preco) {
        setFeedback(vehicleFormFeedback, "Preencha os campos obrigatórios.", "error");
        return;
      }

      try {
        setFeedback(vehicleFormFeedback, "Processando imagens e salvando...");
        if (state.selectedFiles.length > 8) {
          throw new Error("Envie no maximo 8 imagens por vez.");
        }
        const uploadedUrls = await uploadImages();
        const extraUrls = normalizeCommaUrls(payload.fotosExtras);

        const currentPhotos = state.editingVehicleId ? state.editingVehiclePhotos : [];
        payload.fotos = [...new Set([...currentPhotos, ...extraUrls, ...uploadedUrls])];
        delete payload.fotosExtras;
        delete payload.id;

        const endpoint = state.editingVehicleId
          ? `/api/vehicles/${state.editingVehicleId}`
          : "/api/vehicles";
        const method = state.editingVehicleId ? "PUT" : "POST";

        const response = await AppAPI.request(endpoint, { method, body: payload });
        setFeedback(vehicleFormFeedback, response.message, "success");
        resetVehicleForm();
        await Promise.all([loadDashboard(), loadVehicles()]);
      } catch (error) {
        setFeedback(vehicleFormFeedback, error.message, "error");
      }
    });
  }

  if (vehiclesTableBody) {
    vehiclesTableBody.addEventListener("click", async (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      const action = button.dataset.action;
      const vehicleId = Number(button.dataset.id);
      if (!action || !vehicleId) return;
      await handleVehicleAction(action, vehicleId);
    });
  }

  if (adminSearchForm) {
    adminSearchForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(adminSearchForm);
      state.filters.search = String(formData.get("search") || "").trim();
      state.filters.status = String(formData.get("status") || "").trim();
      await loadVehicles();
    });
  }
  renderPhotoManager();
  checkSession();
})();
