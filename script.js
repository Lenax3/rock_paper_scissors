const pointsHumanDisplay = document.getElementById("points_human");
const pointsComputerDisplay = document.getElementById("points_computer");
const messageDisplay = document.getElementById("result_message");
const startButton = document.getElementById("start_button");


let humanScore = 0;
let computerScore = 0;
let resultMessage;

startButton.addEventListener("click", ()=> {
    const computerChoice = getComputerChoice() 
    const humanChoice = getHumanChoice()
    playRound(humanChoice, computerChoice);
    pointsHumanDisplay.innerHTML = `Human: ${humanScore}`;
    pointsComputerDisplay.innerHTML = `Computer: ${computerScore}`;
    messageDisplay.innerHTML = resultMessage;
});

function getComputerChoice() {
    let random = Math.random();
    if (random < 0.33) return "rock";
    if (random < 0.66) return "paper";
    return "scissors";
}


function getHumanChoice() {
    let choice = prompt("Rock, Paper or Scissors?");
    return choice.toLowerCase();
}


function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();

    if (humanChoice === computerChoice) {
        resultMessage = `Ihr habt beide ${humanChoice} gewählt. Ihr seid beide Loser!`;
        return;
    }

    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        resultMessage = `${humanChoice} schägt ${computerChoice}. Wow, das war fast gut!`;
        humanScore++;
    } else {
       resultMessage = `${computerChoice} schlägt ${humanChoice}. Peinliche Leistung, Kleiner!`;
        computerScore++;
    }
}

