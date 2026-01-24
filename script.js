let questions = [];
let currentQuestion = null;
let currentLanguage = "ur";

function loadQuestions(language) {
  const file = language === "en" ? "ques.json" : "questions.json";

  fetch(file)
    .then(res => res.json())
    .then(data => {
      questions = shuffleArray(data);
      loadQuestion();
    })
    .catch(err => console.error("Error loading questions:", err));
}

function loadQuestion() {
  if (questions.length === 0) return;

  currentQuestion = questions.pop();
  document.getElementById("question").innerText = currentQuestion.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  currentQuestion.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(opt);
    optionsDiv.appendChild(btn);
  });

  document.getElementById("feedback").innerText = "";
  document.getElementById("reference").innerText = "";
}

function checkAnswer(selected) {
  const feedback = document.getElementById("feedback");
  const reference = document.getElementById("reference");

  if (selected === currentQuestion.answer) {
    feedback.innerText = "✅ Correct";
    feedback.style.color = "#2E8B57";
  } else {
    feedback.innerText = "❌ Wrong";
    feedback.style.color = "#B44444";
  }

  reference.innerText = currentQuestion.reference || "";
}

function shuffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

/* Language Toggle */
document.getElementById("langSelect").addEventListener("change", (e) => {
  currentLanguage = e.target.value;
  loadQuestions(currentLanguage);
});

/* Initial Load */
loadQuestions("en");

