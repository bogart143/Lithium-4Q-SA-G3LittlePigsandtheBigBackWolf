const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {
    let user = PARAMS.get("user");
    document.getElementById("greetings").innerText = `Hello, ${user}!`;
}

function startGame() {
    let user = PARAMS.get("user");
    window.location.href = "game.html?user=" + user;
}