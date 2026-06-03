const pointsHumanDisplay = document.getElementById("points_human");
const pointsComputerDisplay = document.getElementById("points_computer");
const messageDisplay = document.getElementById("result_message");
//*Buttons//*
const rockButton = document.getElementById("rock");
const paperButton = document.getElementById("paper");
const scissorsButton = document.getElementById("scissors");
const restartButton = document.getElementById("restart");



let humanScore = 0;
let computerScore = 0;
let resultMessage;


function restartGame() {
    humanScore = 0;
    computerScore = 0;
    gameOver = false

    pointsHumanDisplay.textContent = "Human: 0";
    pointsComputerDisplay.textContent = "Computer: 0";

    rockButton.disabled = false;
    paperButton.disabled = false;
    scissorsButton.disabled = false;

    restartButton.style.display ="none";
}


function playGame(humanChoice) {
    //*Spiel beenden, falls Score =5 
     if (humanScore >= 5 || computerScore >=5) {
        return
    }

    const computerChoice = getComputerChoice();
   

    playRound(humanChoice, computerChoice);

    pointsHumanDisplay.textContent = `Human: ${humanScore}`;
    pointsComputerDisplay.textContent = `Computer: ${computerScore}`;
    messageDisplay.textContent = resultMessage;

    if (humanScore ===5) {
        messageDisplay.textContent = "Human gewinnt. Next Time, Sasuke";

        rockButton.disabled = true;
        paperButton.disabled = true;
        scissorsButton.disabled = true;
        restartButton.style.display ="block";
        return;
    }

    if (computerScore ===5) {
        messageDisplay.textContent = "Computer gewinnt. SIE KLAUEN UNSERE JOOOOBS!!!"

        rockButton.disabled = true;
        paperButton.disabled = true;
        scissorsButton.disabled = true;

        restartButton.style.display ="block";
        return;
    }
}


function getComputerChoice() {
    let random = Math.random();
    if (random < 0.33) return "rock";
    if (random < 0.66) return "paper";
    return "scissors";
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
        resultMessage = `${humanChoice} schlägt ${computerChoice}. Wow, das war fast gut!`;
        humanScore++;
    } else {
       resultMessage = `${computerChoice} schlägt ${humanChoice}. Peinliche Leistung, Kleiner!`;
        computerScore++;
    }
    }

    //*Event Listener -> Bei Aktion X passiert Y*//
    rockButton.addEventListener("click", () => {
        playGame("rock");
    });

    paperButton.addEventListener("click", () => {
        playGame("paper");
    })

    scissorsButton.addEventListener ("click", () => {
        playGame("scissors")
    
    })

    restartButton.addEventListener("click", restartGame);
