const quizData = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: 1,
  },
  {
    question: "What is the largest planet in our solar system?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: 2,
  },
  {
    question: "Which planet is closest to the Sun?",
    options: ["Mercury", "Venus", "Earth", "Mars"],
    answer: 0,
  },
  {
    question: "What is the name of the fifth planet from the Sun?",
    options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
    answer: 0,
  },
  {
    question: "Which planet has the most moons?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: 3,
  },
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  document.getElementById("result").classList.add("hidden");
  const questionData = quizData[currentQuestion];
  document.getElementById("question").textContent = questionData.question;

  const optionsContainer = document.getElementById("options");
  optionsContainer.innerHTML = "";

  questionData.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option-btn");
    button.onclick = () => checkAnswer(index, button);
    optionsContainer.appendChild(button);
  });

  document.getElementById("next").classList.add("hidden");
}

function checkAnswer(selectedIndex, clickedButton) {
  const correctIndex = quizData[currentQuestion].answer;
  const optionsContainer = document.getElementById("options");
  const buttons = optionsContainer.querySelectorAll("button");

  clickedButton.style.backgroundColor = "yellow";

  buttons.forEach((btn) => (btn.disabled = true));

  setTimeout(() => {
    if (selectedIndex === correctIndex) {
      clickedButton.style.backgroundColor = "green";
      score++;
    } else {
      clickedButton.style.backgroundColor = "red";
      buttons[correctIndex].style.backgroundColor = "green"; 
    }

    if (currentQuestion < quizData.length - 1) {
      document.getElementById("next").classList.remove("hidden");
    } else {
      document.getElementById("next").style.display = "none"; 
      showResult();
    }
  }, 1000);
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  }
}

function showResult() {
  document.getElementById("question").textContent = "Quiz Completed!";
  document.getElementById("options").innerHTML = "";
  document.getElementById("result").textContent = `Your score: ${score} / ${quizData.length}`;
  document.getElementById("result").classList.remove("hidden");
  document.getElementById("next").style.display = "none";
}

loadQuestion();
