// --- QUIZ DATA AND LOGIC ---
const quizData = [
    {
        question: "What is the largest contributor to global warming?",
        a: "Deforestation",
        b: "Burning of Fossil Fuels",
        c: "Industrial Pollution",
        d: "Livestock Farming",
        correct: "b",
    },
    {
        question: "Which of these is a renewable energy source?",
        a: "Natural Gas",
        b: "Coal",
        c: "Solar Power",
        d: "Nuclear Fission",
        correct: "c",
    },
    {
        question: "What does the '3 R's' of waste management stand for?",
        a: "Reduce, Reuse, Recycle",
        b: "Reduce, Replant, Regrow",
        c: "Remove, Rebuild, Restore",
        d: "Resist, React, Report",
        correct: "a",
    },
    {
        question: "Which gas is most responsible for the greenhouse effect?",
        a: "Oxygen ($O_2$)",
        b: "Nitrogen ($N_2$)",
        c: "Methane ($CH_4$)",
        d: "Carbon Dioxide ($CO_2$)",
        correct: "d",
    },
    {
        question: "What is biodiversity?",
        a: "The study of biological systems",
        b: "The variety of life in the world or a particular habitat",
        c: "A type of renewable energy",
        d: "The amount of biomass in an ecosystem",
        correct: "b",
    }
];

const quizContainer = document.getElementById('quiz-container');
const questionEl = document.getElementById('question-text');
const answerEls = document.querySelectorAll('.answer');
const a_text = document.getElementById('a_text');
const b_text = document.getElementById('b_text');
const c_text = document.getElementById('c_text');
const d_text = document.getElementById('d_text');
const submitBtn = document.getElementById('submit-btn');

let currentQuiz = 0;
let score = 0;

loadQuiz();

function loadQuiz() {
    deselectAnswers();
    const currentQuizData = quizData[currentQuiz];
    questionEl.innerText = currentQuizData.question;
    a_text.innerText = currentQuizData.a;
    b_text.innerText = currentQuizData.b;
    c_text.innerText = currentQuizData.c;
    d_text.innerText = currentQuizData.d;
}

function deselectAnswers() {
    answerEls.forEach(answerEl => answerEl.checked = false);
}

function getSelected() {
    let answer;
    answerEls.forEach(answerEl => {
        if (answerEl.checked) {
            answer = answerEl.id;
        }
    });
    return answer;
}

submitBtn.addEventListener('click', () => {
    const answer = getSelected();
    if (answer) {
        if (answer === quizData[currentQuiz].correct) {
            score++;
        }
        currentQuiz++;
        if (currentQuiz < quizData.length) {
            loadQuiz();
        } else {
            quizContainer.innerHTML = `
                <h2>You answered ${score}/${quizData.length} questions correctly!</h2>
                <p>You've earned ${score * 10} Eco-Points!</p>
                <button onclick="location.reload()">Reload Quiz</button>
            `;
            // Note: In a real app, you'd update the user's score in a database here.
        }
    }
});


// --- MULTIPLAYER SIMULATION ---
const findMatchBtn = document.getElementById('find-match-btn');
const matchStatus = document.getElementById('match-status');

findMatchBtn.addEventListener('click', () => {
    matchStatus.innerText = "Searching for an opponent...";
    findMatchBtn.disabled = true;

    setTimeout(() => {
        matchStatus.innerText = "Opponent found: EcoWarrior_99! Starting match...";
    }, 2000);

    setTimeout(() => {
        // In a real application, you would redirect both users to a quiz room.
        // For this demo, we'll just scroll to the single-player quiz.
        document.getElementById('quiz-section').scrollIntoView({ behavior: 'smooth' });
        matchStatus.innerText = "Your multiplayer quiz has started below!";
    }, 4000);
});


// --- LEADERBOARD LOGIC ---
const leaderboardData = [
    { name: 'GaiaGuardian', score: 2450 },
    { name: 'EcoWarrior_99', score: 2310 },
    { name: 'RecycleRex', score: 2100 },
    { name: 'SolarFlare', score: 1980 },
    { name: 'AquaMan', score: 1750 },
    { name: 'CompostKing', score: 1540 },
    { name: 'TreeHugger_25', score: 1220 },
    { name: 'WindWhisperer', score: 980 },
];

const leaderboardList = document.getElementById('leaderboard-list');

function loadLeaderboard() {
    // Sort players by score in descending order
    leaderboardData.sort((a, b) => b.score - a.score);

    leaderboardList.innerHTML = ''; // Clear existing list

    leaderboardData.forEach((player, index) => {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <span>#${index + 1}</span>
            <span class="player-name">${player.name}</span>
            <span>${player.score}</span>
        `;
        leaderboardList.appendChild(listItem);
    });
}

// Load the leaderboard when the page loads
window.addEventListener('load', loadLeaderboard);