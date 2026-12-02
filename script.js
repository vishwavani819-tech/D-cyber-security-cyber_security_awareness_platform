const quizQuestions = [
  {
    question: "You receive a message asking you to click a link and enter your bank OTP. What should you do?",
    options: ["Enter the OTP quickly", "Forward the message to friends", "Do not click; verify through your bank's official channel"],
    answer: 2,
    explanation: "Never share an OTP or enter it through an unexpected link."
  },
  {
    question: "A caller says you are under digital arrest and must transfer money immediately. What is safest?",
    options: ["Transfer money to avoid arrest", "End the call and verify independently", "Share your bank details"],
    answer: 1,
    explanation: "Threats and urgent payment demands are major warning signs. Do not transfer money."
  },
  {
    question: "Where should you normally download mobile applications?",
    options: ["From random links", "From trusted official app stores", "From unknown pop-up advertisements"],
    answer: 1,
    explanation: "Use trusted app stores and check the app publisher and permissions."
  },
  {
    question: "What is phishing?",
    options: ["A method of tricking people into sharing sensitive information", "A way to make your internet faster", "A type of phone charger"],
    answer: 0,
    explanation: "Phishing uses fake messages or websites to steal information."
  },
  {
    question: "What should you do if you notice an unauthorized bank transaction?",
    options: ["Wait for several weeks", "Delete all messages", "Contact your bank and report the fraud immediately"],
    answer: 2,
    explanation: "Act quickly, contact your bank, preserve evidence, and report the incident."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;
let quizCompleted = false;

const questionElement = document.getElementById("quiz-question");
const optionsElement = document.getElementById("quiz-options");
const feedbackElement = document.getElementById("quiz-feedback");
const progressElement = document.getElementById("quiz-progress");
const nextButton = document.getElementById("next-button");

function showQuestion() {
  answered = false;
  const item = quizQuestions[currentQuestion];
  questionElement.textContent = item.question;
  optionsElement.innerHTML = "";
  feedbackElement.textContent = "";
  progressElement.textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
  nextButton.disabled = true;
  nextButton.textContent = currentQuestion === quizQuestions.length - 1 ? "See result" : "Next question";

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.textContent = option;
    button.addEventListener("click", () => selectAnswer(index));
    optionsElement.appendChild(button);
  });
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const item = quizQuestions[currentQuestion];
  const buttons = optionsElement.querySelectorAll("button");

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.answer) button.classList.add("correct");
    if (index === selectedIndex && index !== item.answer) button.classList.add("wrong");
  });

  if (selectedIndex === item.answer) {
    score++;
    feedbackElement.textContent = "Correct! " + item.explanation;
    feedbackElement.style.color = "#13834d";
  } else {
    feedbackElement.textContent = "Not quite. " + item.explanation;
    feedbackElement.style.color = "#b83232";
  }
  nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
  if (!answered) return;

  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    questionElement.textContent = `Quiz completed! Your score: ${score} out of ${quizQuestions.length}.`;
    optionsElement.innerHTML = "";
    feedbackElement.textContent = score === quizQuestions.length
      ? "Excellent! You have strong cyber safety awareness."
      : "Good effort! Review the safety tips and try again.";
    feedbackElement.style.color = "#174b88";
    progressElement.textContent = "Completed";
    nextButton.textContent = "Try again";
    nextButton.disabled = false;
    quizCompleted = true;
    saveQuizProgress();
    updateDashboard();
    nextButton.onclick = restartQuiz;
  }
});

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  quizCompleted = false;
  nextButton.onclick = null;
  showQuestion();
}

showQuestion();

const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("cybersafe-theme");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
}

applyTheme(savedTheme === "dark" ? "dark" : "light");
themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("cybersafe-theme", nextTheme);
  applyTheme(nextTheme);
});

const checklistItems = [...document.querySelectorAll(".checklist-item")];
const savedChecklist = JSON.parse(localStorage.getItem("cybersafe-checklist") || "[]");

checklistItems.forEach((item, index) => {
  item.checked = Boolean(savedChecklist[index]);
  item.addEventListener("change", () => {
    localStorage.setItem("cybersafe-checklist", JSON.stringify(checklistItems.map((entry) => entry.checked)));
    updateDashboard();
  });
});

function saveQuizProgress() {
  const previousBest = Number(localStorage.getItem("cybersafe-best-score") || 0);
  localStorage.setItem("cybersafe-best-score", String(Math.max(previousBest, score)));
  localStorage.setItem("cybersafe-quiz-completed", "true");
}

function updateDashboard() {
  const completed = localStorage.getItem("cybersafe-quiz-completed") === "true";
  const bestScore = Number(localStorage.getItem("cybersafe-best-score") || 0);
  const checkedCount = checklistItems.filter((item) => item.checked).length;

  document.getElementById("quiz-status").textContent = completed ? "Completed" : "Not completed";
  document.getElementById("quiz-progress-bar").style.width = completed ? "100%" : "0%";
  document.getElementById("best-score").textContent = `${bestScore} / ${quizQuestions.length}`;
  document.getElementById("score-progress-bar").style.width = `${(bestScore / quizQuestions.length) * 100}%`;
  document.getElementById("checklist-status").textContent = `${checkedCount} / ${checklistItems.length} complete`;
  document.getElementById("checklist-progress-bar").style.width = `${(checkedCount / checklistItems.length) * 100}%`;
}

document.getElementById("reset-progress").addEventListener("click", () => {
  localStorage.removeItem("cybersafe-best-score");
  localStorage.removeItem("cybersafe-quiz-completed");
  localStorage.removeItem("cybersafe-checklist");
  checklistItems.forEach((item) => { item.checked = false; });
  updateDashboard();
});

const feedbackForm = document.getElementById("feedback-form");
feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(feedbackForm);
  const name = String(formData.get("name")).trim();
  document.getElementById("feedback-status").textContent =
    `Thank you, ${name}. Your summary is ready locally; no data was sent.`;
  feedbackForm.reset();
});

updateDashboard();
