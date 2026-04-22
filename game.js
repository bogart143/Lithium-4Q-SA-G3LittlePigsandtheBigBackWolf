let currentQuestion = 1;
let level = "";

let score = 0;
let timer;
let timeLeft = 0;

let levels = ["easy", "medium", "hard", "extreme"];
let currentLevelIndex = 0;

const PARAMS = new URLSearchParams(window.location.search);
let username = PARAMS.get("user");

function easyLevel() {
    score = 0;
    currentLevelIndex = 0;
    startLevel();
}

function startLevel() {
    level = levels[currentLevelIndex];
    currentQuestion = 1;

    if (level === "easy") timeLeft = 30;
    if (level === "medium") timeLeft = 20;
    if (level === "hard") timeLeft = 15;
    if (level === "extreme") timeLeft = 12;

    startTimer();
    showQuestion();
}

function startTimer() {
    clearInterval(timer);

    timer = setInterval(() => {
        timeLeft--;

        document.getElementById("levelText").innerText =
            `Player: ${username} | Level: ${level.toUpperCase()} | Time: ${timeLeft}s | Score: ${score}`;

        if (timeLeft <= 0) {
            clearInterval(timer);
            nextLevel();
        }
    }, 1000);
}

function nextLevel() {
    clearInterval(timer);
    currentLevelIndex++;

    if (currentLevelIndex < levels.length) {
        startLevel();
    } else {
        endGame();
    }
}

function endGame() {
    saveScore(username, score);

    document.getElementById("game").innerHTML = `
        <h2>Game Over!</h2>
        <p>${username}, Your Total Score: ${score}</p>
        <h3>Leaderboard</h3>
        <div id="leaderboard"></div>
        <button onclick="location.reload()">Play Again</button>
    `;

    showLeaderboard();
}

function saveScore(name, score) {
    let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

    leaderboard.push({ name: name, score: score });

    leaderboard.sort((a, b) => b.score - a.score);

    leaderboard = leaderboard.slice(0, 5);

    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
}

function showLeaderboard() {
    let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
    let html = "<ol>";

    leaderboard.forEach(player => {
        html += `<li>${player.name} - ${player.score}</li>`;
    });

    html += "</ol>";

    document.getElementById("leaderboard").innerHTML = html;
}

function showQuestion() {
    let questionText = "";
    let choice1 = "";
    let choice2 = "";
    let choice3 = "";
    let choice4 = "";
    let answer = "";
    let explanation = "";

    if (level === "easy") {
        if (currentQuestion === 1) {
            questionText = "Which is the odd one out?";
            choice1 = "Cat"; choice2 = "Dog"; choice3 = "Snake"; choice4 = "Tiger";
            answer = "Snake"; explanation = "Snake is a reptile.";
        } else if (currentQuestion === 2) {
            questionText = "Which is the odd one out?";
            choice1 = "2"; choice2 = "4"; choice3 = "6"; choice4 = "9";
            answer = "9"; explanation = "9 is odd.";
        } else if (currentQuestion === 3) {
            questionText = "Which is the odd one out?";
            choice1 = "Apple"; choice2 = "Banana"; choice3 = "Carrot"; choice4 = "Mango";
            answer = "Carrot"; explanation = "Carrot is a vegetable.";
        } else if (currentQuestion === 4) {
            questionText = "Which is the odd one out?";
            choice1 = "Monday"; choice2 = "Tuesday"; choice3 = "Friday"; choice4 = "Christmas";
            answer = "Christmas"; explanation = "Christmas is a holiday.";
        } else if (currentQuestion === 5) {
            questionText = "Which is the odd one out?";
            choice1 = "Red"; choice2 = "Blue"; choice3 = "Green"; choice4 = "Circle";
            answer = "Circle"; explanation = "Circle is a shape.";
        }
    }

    if (level === "medium") {
        if (currentQuestion === 1) {
            questionText = "Which is the odd one out?";
            choice1 = "10"; choice2 = "20"; choice3 = "30"; choice4 = "25";
            answer = "25"; explanation = "25 is not multiple of 10.";
        } else if (currentQuestion === 2) {
            questionText = "Which is the odd one out?";
            choice1 = "Square"; choice2 = "Rectangle"; choice3 = "Triangle"; choice4 = "Cube";
            answer = "Cube"; explanation = "Cube is 3D.";
        } else if (currentQuestion === 3) {
            questionText = "Which is the odd one out?";
            choice1 = "Oxygen"; choice2 = "Hydrogen"; choice3 = "Water"; choice4 = "Nitrogen";
            answer = "Water"; explanation = "Water is a compound.";
        } else if (currentQuestion === 4) {
            questionText = "Which is the odd one out?";
            choice1 = "January"; choice2 = "February"; choice3 = "April"; choice4 = "June";
            answer = "February"; explanation = "February has different days.";
        } else if (currentQuestion === 5) {
            questionText = "Which is the odd one out?";
            choice1 = "Philippines"; choice2 = "Japan"; choice3 = "China"; choice4 = "Asia";
            answer = "Asia"; explanation = "Asia is continent.";
        }
    }

    if (level === "hard") {
        if (currentQuestion === 1) {
            questionText = "Which is the odd one out?";
            choice1 = "15"; choice2 = "25"; choice3 = "35"; choice4 = "40";
            answer = "40"; explanation = "40 is een.";
        } else if (currentQuestion === 2) {
            questionText = "Which is the odd one out?";
            choice1 = "Heart"; choice2 = "Brain"; choice3 = "Stomach"; choice4 = "Bone";
            answer = "Bone"; explanation = "Bone is not an organ.";
        } else if (currentQuestion === 3) {
            questionText = "Which is the odd one out?";
            choice1 = "Mercury"; choice2 = "Venus"; choice3 = "Earth"; choice4 = "Sun";
            answer = "Sun"; explanation = "Sun is a star.";
        } else if (currentQuestion === 4) {
            questionText = "Which is the odd one out?";
            choice1 = "9"; choice2 = "16"; choice3 = "25"; choice4 = "30";
            answer = "30"; explanation = "30 is not a square.";
        } else if (currentQuestion === 5) {
            questionText = "Which is the odd one out?";
            choice1 = "Democracy"; choice2 = "Monarchy"; choice3 = "Republic"; choice4 = "Economy";
            answer = "Economy"; explanation = "Economy is not a government.";
        }
    }

    if (level === "extreme") {
        if (currentQuestion === 1) {
            questionText = "Which is the odd one out?";
            choice1 = "1"; choice2 = "2"; choice3 = "3"; choice4 = "4";
            answer = "1"; explanation = "1 is not a prime.";
        } else if (currentQuestion === 2) {
            questionText = "Which is the odd one out?";
            choice1 = "8"; choice2 = "27"; choice3 = "64"; choice4 = "100";
            answer = "100"; explanation = "100 is not a cube.";
        } else if (currentQuestion === 3) {
            questionText = "Which is the odd one out?";
            choice1 = "Square"; choice2 = "Rectangle"; choice3 = "Parallelogram"; choice4 = "Circle";
            answer = "Circle"; explanation = "Circle has no straight sides.";
        } else if (currentQuestion === 4) {
            questionText = "Which is the odd one out?";
            choice1 = "Light"; choice2 = "Sound"; choice3 = "Heat"; choice4 = "Rock";
            answer = "Rock"; explanation = "Rock is not an energy.";
        } else if (currentQuestion === 5) {
            questionText = "Which is the odd one out?";
            choice1 = "Aeropyrum pernix"; choice2 = "Bacillus anthracis"; choice3 = "Sulfolobus tokodaii"; choice4 = "Thermoproteus tenax";
            answer = "Bacillus anthracis"; explanation = "Bacillus anthracis is a bacterium.";
        }
    }

    let html = `<h2>Question ${currentQuestion} / 5</h2>
    <p>${questionText}</p>
    <div class="choices">
        <button onclick="checkAnswer('${choice1}','${answer}','${explanation}')">${choice1}</button>
        <button onclick="checkAnswer('${choice2}','${answer}','${explanation}')">${choice2}</button>
        <button onclick="checkAnswer('${choice3}','${answer}','${explanation}')">${choice3}</button>
        <button onclick="checkAnswer('${choice4}','${answer}','${explanation}')">${choice4}</button>
    </div>
    <p id="feedback"></p>`;

    document.getElementById("game").innerHTML = html;
}

function checkAnswer(choice, answer, explanation) {
    let feedback = document.getElementById("feedback");

    if (choice === answer) {
        feedback.innerText = "Correct! " + explanation;

        if (level === "easy") score += 1;
        if (level === "medium") score += 2;
        if (level === "hard") score += 2;
        if (level === "extreme") score += 3;

    } else {
        feedback.innerText = "Incorrect! " + explanation;

        if (level === "extreme") score -= 2;
    }

    let buttons = document.querySelectorAll(".choices button");
    buttons.forEach(btn => btn.disabled = true);

    setTimeout(() => {
        if (currentQuestion < 5) {
            currentQuestion++;
            showQuestion();
        } else {
            nextLevel();
        }
    }, 1200);
}