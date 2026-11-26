
// TEMPORARY IT TRIVIA QUESTIONS
// We can replace these with your final questions later.

const quizData = [
    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: "Central Processing Unit"
    },
    {
        question: "Which of these is an operating system?",
        options: [
            "Google Chrome",
            "Windows",
            "Microsoft Word",
            "HTML"
        ],
        answer: "Windows"
    },
    {
        question: "What does RAM stand for?",
        options: [
            "Read Access Memory",
            "Random Access Memory",
            "Rapid Action Module",
            "Run All Memory"
        ],
        answer: "Random Access Memory"
    },
    {
        question: "Which language is commonly used to structure web pages?",
        options: [
            "Java",
            "Python",
            "HTML",
            "SQL"
        ],
        answer: "HTML"
    },
    {
        question: "What is the main purpose of a firewall?",
        options: [
            "To cool down a computer",
            "To protect a network from unauthorized access",
            "To increase screen brightness",
            "To store files"
        ],
        answer: "To protect a network from unauthorized access"
    }
];

// GAME VARIABLES

let currentQuestion = 0;
let score = 0;
let answered = false;

// HTML ELEMENTS

const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const questionCount = document.getElementById("question-count");
const scoreElement = document.getElementById("score");
const feedbackElement = document.getElementById("feedback");
const progressElement = document.getElementById("progress");

// START GAME

startBtn.addEventListener("click", startGame);

function startGame() {
    currentQuestion = 0;
    score = 0;

    welcomeScreen.classList.add("hidden");
    resultsScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}

// DISPLAY QUESTION

function showQuestion() {
    answered = false;

    const current = quizData[currentQuestion];

    questionElement.textContent = current.question;
    questionCount.textContent =
        `Question ${currentQuestion + 1} of ${quizData.length}`;

    scoreElement.textContent = `Score: ${score}`;

    progressElement.style.width =
        `${(currentQuestion / quizData.length) * 100}%`;

    feedbackElement.textContent = "";
    optionsElement.innerHTML = "";

    nextBtn.disabled = true;

    current.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option-btn");

        button.addEventListener("click", () => {
            selectAnswer(button, option);
        });

        optionsElement.appendChild(button);
    });
}

// CHECK ANSWER

function selectAnswer(button, selectedOption) {
    if (answered) return;

    answered = true;

    const correctAnswer = quizData[currentQuestion].answer;
    const allButtons = optionsElement.querySelectorAll("button");

    allButtons.forEach(optionButton => {
        optionButton.disabled = true;

        if (optionButton.textContent === correctAnswer) {
            optionButton.classList.add("correct");
        }
    });

    if (selectedOption === correctAnswer) {
        score++;
        feedbackElement.textContent = "Correct! Great job!";
        button.classList.add("correct");
    } else {
        feedbackElement.textContent =
            `Not quite! The correct answer was: ${correctAnswer}`;

        button.classList.add("incorrect");
    }

    scoreElement.textContent = `Score: ${score}`;
    nextBtn.disabled = false;
}

// NEXT QUESTION

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        showQuestion();
    } else {
        showResults();
    }
});

// SHOW FINAL SCORE

function showResults() {
    quizScreen.classList.add("hidden");
    resultsScreen.classList.remove("hidden");

    progressElement.style.width = "100%";

    document.getElementById("final-score").textContent =
        `${score} out of ${quizData.length}`;

    let message;

    if (score === quizData.length) {
        message = "Perfect score! You're a tech genius!";
    } else if (score >= 3) {
        message = "Nice work! You know your technology!";
    } else {
        message = "Keep practicing! You'll get there!";
    }

    document.getElementById("result-message").textContent = message;
}

// PLAY AGAIN

restartBtn.addEventListener("click", startGame);
