(function initContactPage() {
  const form = document.getElementById("contactPageForm");
  const feedback = document.getElementById("contactPageFeedback");

  if (!form || !feedback) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(form).entries());

    if (String(payload.mensagem || "").trim().length < 10) {
      feedback.textContent = "A mensagem deve ter pelo menos 10 caracteres.";
      feedback.className = "feedback error";
      return;
    }

    feedback.textContent = "Enviando...";
    feedback.className = "feedback";

    try {
      const response = await AppAPI.request("/api/contact", {
        method: "POST",
        body: payload
      });
      feedback.textContent = response.message;
      feedback.className = "feedback success";
      form.reset();
    } catch (error) {
      feedback.textContent = error.message;
      feedback.className = "feedback error";
    }
  });
})();
