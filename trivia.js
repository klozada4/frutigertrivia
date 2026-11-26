
//IT TRIVIA QUESTIONS//

const quizData = [
    {
        question: "What is the main purpose of a file server?",
        options: [
            "To store and share data across a network",
            "To manage email accounts",
            "To block unauthorized internet traffic",
            "To host websites"
        ],
        answer: "To store and share data across a network"
    },
    {
        question: "What does SQL stand for?",
        options: [
            "System Question Language",
            "Structured Query Language",
            "Standard Quick Logic",
            "Software Quality Level"
        ],
        answer: "Structured Query Language"
    },
    {
        question: "What device directs data between different networks?",
        options: [
            "Router",
            "Keyboard",
            "Monitor",
            "Printer"
        ],
        answer: "Router"
    },
    {
        question: "What is phishing?",
        options: [
            "A way to improve internet speed",
            "A scam that tricks people into revealing sensitive information",
            "A computer programming language",
            "A method of backing up files"
        ],
        answer: "A scam that tricks people into revealing sensitive information"
    },
    {
        question: "What is the term for a software application that enables users to access and view web pages on the Internet?",
        options: [
            "Web browser",
            "Search engine",
            "Operating system",
            "Web server"
        ],
        answer: "Web browser"
    },
    {
        question: "What is the difference between RAM and storage?",
        options: [
            "RAM stores files permanently, while storage is temporary",
            "They perform exactly the same function",
            "RAM temporarily holds active data, while storage keeps data long-term",
            "Storage is only used for applications"
        ],
        answer: "RAM temporarily holds active data, while storage keeps data long-term"
    },
    {
        question: "What is a local area network (LAN)?",
        options: [
            "A network connecting computers across different countries",
            "A group of computers connected within a confined geographic area",
            "A network used only by mobile phones",
            "A system for storing files online"
        ],
        answer: "A group of computers connected within a confined geographic area"
    },
    {
        question: "What does CSS control in web development?",
        options: [
            "The appearance and styling of a webpage",
            "The computer's operating system",
            "Database security",
            "Network connections"
        ],
        answer: "The appearance and styling of a webpage"
    },
    {
        question: "What does the 'S' in the web address prefix 'HTTPS' stand for?",
        options: [
            "System",
            "Secure",
            "Server",
            "Software"
        ],
        answer: "Secure"
    },
    {
        question: "What is the purpose of a firewall?",
        options: [
            "To cool down a computer",
            "To increase storage space",
            "To monitor and control network traffic",
            "To create websites"
        ],
        answer: "To monitor and control network traffic"
    },
    {
        question: "What is virtualization?",
        options: [
            "Running virtual versions of computing resources, such as operating systems or servers",
            "Replacing all physical computers with tablets",
            "Deleting unused software",
            "Connecting a computer to a printer"
        ],
        answer: "Running virtual versions of computing resources, such as operating systems or servers"
    },
    {
        question: "Which component is responsible for temporarily storing data while a computer is running?",
        options: [
            "SSD",
            "RAM",
            "GPU",
            "Motherboard"
        ],
        answer: "RAM"
    },
    {
        question: "What type of server are you accessing when you download software programs and documents from websites?",
        options: [
            "File Transfer Protocol (FTP) server",
            "Web server",
            "Database server",
            "Mail server"
        ],
        answer: "File Transfer Protocol (FTP) server"
    },
    {
        question: "What is a primary key in a database?",
        options: [
            "A password used to open a database",
            "A field that uniquely identifies each record in a table",
            "The first column displayed on a screen",
            "A backup copy of a database"
        ],
        answer: "A field that uniquely identifies each record in a table"
    },
    {
        question: "What does an operating system do?",
        options: [
            "Only allows users to browse the internet",
            "Manages computer hardware and software resources",
            "Creates passwords automatically",
            "Replaces the computer's processor"
        ],
        answer: "Manages computer hardware and software resources"
    },
    {
        question: "What is the main purpose of a motherboard?",
        options: [
            "To store files permanently",
            "To connect and allow communication between computer components",
            "To protect a computer from viruses",
            "To display images on a monitor"
        ],
        answer: "To connect and allow communication between computer components"
    },
    {
        question: "Which language is primarily used to structure web pages?",
        options: [
            "Java",
            "Python",
            "HTML",
            "SQL"
        ],
        answer: "HTML"
    },
    {
        question: "What does multi-factor authentication (MFA) require?",
        options: [
            "Using the same password on multiple websites",
            "Providing two or more different types of verification",
            "Changing your username every month",
            "Installing multiple antivirus programs"
        ],
        answer: "Providing two or more different types of verification"
    },
    {
        question: "What does the popular document file format acronym 'PDF' stand for?",
        options: [
            "Personal Data File",
            "Portable Document Format",
            "Printed Document Folder",
            "Program Data Format"
        ],
        answer: "Portable Document Format"
    },
    {
        question: "When Apple launched the iMac in 1998, what did Steve Jobs say the 'i' stood for first and foremost?",
        options: [
            "Innovation",
            "Information",
            "Internet",
            "Intelligence"
        ],
        answer: "Internet"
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
