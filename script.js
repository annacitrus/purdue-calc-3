const state = {
  problems: new Set(),
  answers: new Set(),
  currentView: "view-main"
};

const VIEWS = ["view-main", "view-question"];

function showView(id) {
  VIEWS.forEach(v => {
    const el = document.getElementById(v);
    el.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
  state.currentView = id;
}

const qualityOptions = [0, 1, 2, 3, 4, 5];
let queue = [];
let current = null;

function startSession() {
  queue = [...QUESTIONS_DATA];
  showNextQuestion();
}

function showNextQuestion() {
  if (queue.length === 0) {
    showView("view-main");
    return;
  }

  current = queue.shift();

  document.getElementById("question-text").textContent = current.question;
  document.getElementById("feedback").textContent = "";
  document.getElementById("feedback").className = "";
  document.getElementById("quality-options").innerHTML = "";

  const optionsEl = document.getElementById("answer-options");
  optionsEl.innerHTML = "";
  current.answers.forEach(answer => {
    const btn = document.createElement("button");
    btn.textContent = answer.name;
    btn.onclick = () => selectAnswer(answer.name);
    optionsEl.appendChild(btn);
  });

  showView("view-question");
}

function selectAnswer(chosen) {
  const isCorrect = chosen === current.correct_answer;
  const feedbackEl = document.getElementById("feedback");

  feedbackEl.textContent = isCorrect ? "Correct!" : `Incorrect. The answer is ${current.correct_answer}.`;
  feedbackEl.className = isCorrect ? "correct" : "incorrect";

  document.querySelectorAll("#answer-options button").forEach(btn => btn.disabled = true);

  const qualityContainer = document.getElementById("quality-options");
  qualityContainer.innerHTML = "Rate your confidence (0 = blackout, 5 = perfect): ";
  qualityOptions.forEach(q => {
    const btn = document.createElement("button");
    btn.style.display = "inline";
    btn.textContent = q;
    btn.onclick = () => {
      const quality = q;
      // SM-2 logic will use quality here
      qualityContainer.innerHTML = "";
      showNextQuestion();
    };
    qualityContainer.appendChild(btn);
  });
}
