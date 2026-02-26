const state = {
  topics: [
    { id: 1, name: "Biología celular", status: "mastered", nextReview: "2026-02-28", retention: 91 },
    { id: 2, name: "Álgebra lineal", status: "at_risk", nextReview: "2026-02-26", retention: 54 },
    { id: 3, name: "Historia moderna", status: "learning", nextReview: "2026-02-27", retention: 72 },
  ],
  quizQuestions: [
    {
      id: 1,
      topic: "Álgebra lineal",
      prompt: "¿Qué representa el determinante de una matriz cuadrada?",
      options: [
        "El número de columnas",
        "El factor de escala de la transformación lineal",
        "La suma de elementos de la diagonal",
        "El rango máximo posible",
      ],
      correct: 1,
    },
    {
      id: 2,
      topic: "Biología celular",
      prompt: "¿Cuál es la función principal de la mitocondria?",
      options: ["Síntesis de ADN", "Producción de ATP", "Digestión celular", "Transcripción de ARN"],
      correct: 1,
    },
  ],
};

const views = document.querySelectorAll(".view");
const navLinks = document.querySelectorAll(".nav-link");
const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function switchView(viewId) {
  views.forEach((v) => v.classList.toggle("active", v.id === viewId));
  navLinks.forEach((btn) => btn.classList.toggle("active", btn.dataset.view === viewId));
  sidebar.classList.remove("open");
}

navLinks.forEach((button) => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});

menuBtn.addEventListener("click", () => sidebar.classList.toggle("open"));

function badgeByStatus(status) {
  if (status === "mastered") return '<span class="badge mastered">Dominado</span>';
  if (status === "at_risk") return '<span class="badge risk">En riesgo</span>';
  return '<span class="badge learning">Aprendiendo</span>';
}

function renderDashboard() {
  const mastered = state.topics.filter((t) => t.status === "mastered").length;
  const atRisk = state.topics.filter((t) => t.status === "at_risk").length;
  const accuracy = Math.round(state.topics.reduce((acc, t) => acc + t.retention, 0) / state.topics.length);

  document.getElementById("masteredCount").textContent = mastered;
  document.getElementById("riskCount").textContent = atRisk;
  document.getElementById("accuracyAvg").textContent = `${accuracy}%`;

  const topicsList = document.getElementById("topicsList");
  topicsList.innerHTML = state.topics
    .map(
      (topic) => `
      <li class="topic-item">
        <div>
          <strong>${topic.name}</strong><br />
          <small>Retención: ${topic.retention}%</small>
        </div>
        ${badgeByStatus(topic.status)}
      </li>`
    )
    .join("");

  const reviewsList = document.getElementById("reviewsList");
  reviewsList.innerHTML = state.topics
    .sort((a, b) => a.nextReview.localeCompare(b.nextReview))
    .map(
      (topic) => `
      <li class="review-item">
        <div>
          <strong>${topic.name}</strong>
          <p>${new Date(topic.nextReview).toLocaleDateString("es-ES")}</p>
        </div>
        <button class="btn-secondary" onclick="switchView('quiz')">Repasar</button>
      </li>`
    )
    .join("");

  const closestReview = state.topics.slice().sort((a, b) => a.nextReview.localeCompare(b.nextReview))[0];
  document.getElementById("nextReviewBadge").textContent = new Date(closestReview.nextReview).toLocaleDateString("es-ES");

  renderDailyPlan();
}

const uploadForm = document.getElementById("uploadForm");
uploadForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.getElementById("topicTitle").value.trim();
  const sourceContent = document.getElementById("sourceContent").value.trim();

  if (!title || !sourceContent) {
    showToast("Completa todos los campos.");
    return;
  }

  state.topics.push({
    id: Date.now(),
    name: title,
    status: "learning",
    nextReview: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    retention: 65,
  });

  uploadForm.reset();
  renderDashboard();
  showToast("Apuntes cargados. Se han programado preguntas de repaso.");
  switchView("dashboard");
});

function renderQuiz() {
  const container = document.getElementById("quizContainer");
  container.innerHTML = `
    <form id="quizForm">
      ${state.quizQuestions
        .map(
          (q, index) => `
          <div class="quiz-question">
            <p><strong>${index + 1}. ${q.prompt}</strong></p>
            <small>Tema: ${q.topic}</small>
            <div class="option-group">
              ${q.options
                .map(
                  (opt, optIndex) => `
                  <label>
                    <input type="radio" name="q-${q.id}" value="${optIndex}" required />
                    ${opt}
                  </label>`
                )
                .join("")}
            </div>
          </div>`
        )
        .join("")}
      <button type="submit" class="btn-primary">Finalizar sesión</button>
    </form>
  `;

  document.getElementById("quizForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.target);
    let correct = 0;

    state.quizQuestions.forEach((q) => {
      const answer = Number(data.get(`q-${q.id}`));
      if (answer === q.correct) correct += 1;
    });

    const ratio = Math.round((correct / state.quizQuestions.length) * 100);
    showToast(`Sesión completada: ${correct}/${state.quizQuestions.length} (${ratio}%)`);

    state.topics = state.topics.map((topic) => {
      if (topic.status === "at_risk" && ratio >= 70) {
        return { ...topic, status: "learning", retention: Math.min(topic.retention + 12, 100) };
      }
      return topic;
    });

    renderDashboard();
    switchView("dashboard");
  });
}

function renderDailyPlan() {
  const planContainer = document.getElementById("dailyPlan");
  const priority = state.topics
    .slice()
    .sort((a, b) => {
      const riskScore = (t) => (t.status === "at_risk" ? 2 : t.status === "learning" ? 1 : 0);
      return riskScore(b) - riskScore(a) || a.retention - b.retention;
    })
    .slice(0, 4);

  planContainer.innerHTML = priority
    .map(
      (topic, index) => `
      <article class="plan-item">
        <div>
          <strong>${index + 1}. ${topic.name}</strong>
          <p>Estado: ${topic.status.replace("_", " ")} · Retención ${topic.retention}%</p>
        </div>
        <button class="btn-secondary" onclick="switchView('quiz')">Iniciar</button>
      </article>`
    )
    .join("");
}

window.switchView = switchView;
renderDashboard();
renderQuiz();
