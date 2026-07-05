// Game Questions dataset
const questions = [
    { q: "Which of these is the largest organ in the human body?", options: ["Liver", "Skin", "Heart", "Brain"], correct: 2 },
    { q: "The Sardar Vallabhbhai Patel Statue of Unity, the tallest statue in the world, is located on an island in which river?", options: ["Ganga", "Yamuna", "Narmada", "Godavari"], correct: 3 },
    { q: "If a clock shows 3:15, what is the angle between the hour and minute hands?", options: ["7.5°", "15°", "22.5°", "30°"], correct: 0},
    { q: "Which Indian mathematician is credited with introducing the concept of zero as a number?", options: ["Aryabhata", "Brahmagupta", "Ramanujan", "Nagarjuna"], correct: 0 },
    { q: "A man says,Yesterday I was 25, and next year I'll turn 28. On which date does this statement make sense?", options: ["1st January", "31st December", "1st October", "31st March"], correct: 1 }
];


const moneyLadder = ["₹5,000", "₹50,000", "₹5,000,000", "₹50,000,000", "₹1,00,00,000"];

let currentQuestionIndex = 0;
let totalMoneyWon = "₹0";

// Initialize game environment
function initGame() {
    currentQuestionIndex = 0;
    totalMoneyWon = "₹0";
    document.getElementById("win-modal").classList.add("hidden");
    renderMoneyLadder();
    loadQuestion();
}

function renderMoneyLadder() {
    const list = document.getElementById("money-list");
    list.innerHTML = "";
    moneyLadder.forEach((amount, index) => {
        const li = document.createElement("li");
        li.innerText = `${index + 1}: ${amount}`;
        li.id = `ladder-${index}`;
        list.appendChild(li);
    });
}

function loadQuestion() {
    // Check if player has cleared all questions
    if (currentQuestionIndex >= questions.length) {
        showWinCertificate();
        return;
    }

    
    moneyLadder.forEach((_, idx) => {
        document.getElementById(`ladder-${idx}`).classList.remove("active");
    });
    document.getElementById(`ladder-${currentQuestionIndex}`).classList.add("active");

    // Display question payload
    const currentQ = questions[currentQuestionIndex];
    document.getElementById("question-text").innerText = currentQ.q;
    
    for (let i = 0; i < 4; i++) {
        document.getElementById(`opt-${i}`).innerText = currentQ.options[i];
    }
}

function selectOption(selectedIndex) {
    const currentQ = questions[currentQuestionIndex];

    if (selectedIndex === currentQ.correct) {
        // Correct Answer Logic
        totalMoneyWon = moneyLadder[currentQuestionIndex];
        document.getElementById("prize-display").innerText = `Current Prize: ${totalMoneyWon}`;
        currentQuestionIndex++;
        
        alert("Correct Answer! Moving to the next level.");
        loadQuestion();
    } else {
        // Wrong Answer Logic
        alert(`Wrong Answer! Game Over. You walk away with: ${currentQuestionIndex > 0 ? moneyLadder[currentQuestionIndex - 1] : "₹0"}`);
        initGame();
    }
}

function quitGame() {
    alert(`You chose to quit the game! You take home: ${totalMoneyWon}`);
    initGame();
}

function showWinCertificate() {
    document.getElementById("win-modal").classList.remove("hidden");
}

function restartGame() {
    initGame();
}

// Fire system initialization on document load
window.onload = initGame;