// Three-Question Quiz Data Array
// NOTE: No starter files were present in the workspace folder, so this clean
// three-question array is provided. If you have the original EdBytes starter
// array, you can replace the items inside `questions` keeping the same structure.
const questions = [
  {
    question: "Which HTML element is used to link an external CSS stylesheet?",
    options: ["<style>", "<link>", "<script>", "<css>"],
    correctIndex: 1
  },
  {
    question: "Which CSS property controls the space inside an element's border?",
    options: ["margin", "gap", "padding", "border-spacing"],
    correctIndex: 2
  },
  {
    question: "Which JavaScript method selects the first element matching a CSS selector?",
    options: [
      "document.getElementsByClassName()",
      "document.querySelectorAll()",
      "document.getElementBySelector()",
      "document.querySelector()"
    ],
    correctIndex: 3
  }
];

const OPTION_LABELS = ["A", "B", "C", "D"];

// DOM References
const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");
const progressText = document.getElementById("progress-text");
const scoreTracker = document.getElementById("score-tracker");
const progressBarContainer = document.getElementById("progress-bar-container");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const feedbackBox = document.getElementById("feedback-box");
const nextBtn = document.getElementById("next-btn");
const finalScoreEl = document.getElementById("final-score");
const resultMessageEl = document.getElementById("result-message");
const restartBtn = document.getElementById("restart-btn");

// Quiz State
let currentQuestionIndex = 0;
let score = 0;
let questionAnswered = false;

/**
 * Update the progress text, progress bar, and live score tracker.
 */
function updateProgress() {
  const questionNumber = currentQuestionIndex + 1;
  const totalQuestions = questions.length;
  const percent = (questionNumber / totalQuestions) * 100;

  progressText.textContent = `Question ${questionNumber} of ${totalQuestions}`;
  scoreTracker.textContent = `Score: ${score}/${totalQuestions}`;
  progressFill.style.width = `${percent}%`;
  progressBarContainer.setAttribute("aria-valuemax", String(totalQuestions));
  progressBarContainer.setAttribute("aria-valuenow", String(questionNumber));
}

/**
 * Render the current question and dynamically create answer buttons.
 */
function loadQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionAnswered = false;

  updateProgress();

  questionText.textContent = currentQuestion.question;
  answersContainer.innerHTML = "";

  feedbackBox.className = "feedback-box hidden";
  feedbackBox.textContent = "";

  nextBtn.classList.add("hidden");
  nextBtn.textContent =
    currentQuestionIndex === questions.length - 1
      ? "View Final Score"
      : "Next Question";

  currentQuestion.options.forEach((optionText, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-btn";
    button.dataset.index = String(index);

    const labelSpan = document.createElement("span");
    labelSpan.className = "option-label";
    labelSpan.textContent = OPTION_LABELS[index] || String(index + 1);

    const textSpan = document.createElement("span");
    textSpan.className = "option-text";
    textSpan.textContent = optionText;

    button.appendChild(labelSpan);
    button.appendChild(textSpan);

    button.addEventListener("click", () => handleAnswerSelection(index, button));
    answersContainer.appendChild(button);
  });
}

/**
 * Handle answer selection, display immediate feedback, and lock the question
 * so each question can only be answered and counted once.
 */
function handleAnswerSelection(selectedIndex, selectedButton) {
  if (questionAnswered) {
    return;
  }

  questionAnswered = true;

  const currentQuestion = questions[currentQuestionIndex];
  const correctIndex = currentQuestion.correctIndex;
  const correctAnswerText = currentQuestion.options[correctIndex];
  const allButtons = answersContainer.querySelectorAll(".answer-btn");

  allButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === correctIndex) {
      btn.classList.add("correct");
    } else if (idx !== selectedIndex) {
      btn.classList.add("muted");
    }
  });

  if (selectedIndex === correctIndex) {
    score += 1;
    selectedButton.classList.add("correct");
    feedbackBox.textContent = "Correct!";
    feedbackBox.className = "feedback-box correct";
  } else {
    selectedButton.classList.add("incorrect");
    feedbackBox.textContent = `Incorrect! The correct answer is: ${correctAnswerText}`;
    feedbackBox.className = "feedback-box incorrect";
  }

  scoreTracker.textContent = `Score: ${score}/${questions.length}`;
  nextBtn.classList.remove("hidden");
}

/**
 * Advance to the next question or show the final score screen.
 */
function handleNextQuestion() {
  if (!questionAnswered) {
    return;
  }

  currentQuestionIndex += 1;

  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showFinalResults();
  }
}

/**
 * Display the final score out of the total number of questions.
 */
function showFinalResults() {
  const totalQuestions = questions.length;
  quizContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");

  finalScoreEl.textContent = `${score}/${totalQuestions}`;

  if (score === totalQuestions) {
    resultMessageEl.textContent =
      "Excellent work! You answered all three questions correctly.";
  } else if (score === 0) {
    resultMessageEl.textContent =
      "Keep practicing! Review the answers and try the quiz again.";
  } else {
    resultMessageEl.textContent =
      `Good effort! You got ${score} out of ${totalQuestions} correct. Try again to aim for a perfect score.`;
  }
}

/**
 * Reset quiz state and start again from question 1.
 */
function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  questionAnswered = false;

  resultContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");

  loadQuestion();
}

// Event Listeners
nextBtn.addEventListener("click", handleNextQuestion);
restartBtn.addEventListener("click", restartQuiz);

// Initialize Quiz
loadQuestion();
