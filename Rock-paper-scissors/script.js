// Constantes du jeu
const CHOICES = ["pierre", "feuille", "ciseaux"];
const ICONS = {
  pierre: "✊",
  feuille: "✋",
  ciseaux: "✌️"
};
const WINNING_SCORE = 5;

// État de la partie
let playerScore = 0;
let computerScore = 0;
let roundNumber = 0;
let gameOver = false;

// Sélection des éléments du DOM
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const playerChoiceDisplay = document.getElementById("player-choice-display");
const computerChoiceDisplay = document.getElementById("computer-choice-display");
const resultMessageEl = document.getElementById("result-message");
const historyListEl = document.getElementById("history-list");
const choiceButtons = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("reset-btn");

// Retourne un choix aléatoire pour l'ordinateur
function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * CHOICES.length);
  return CHOICES[randomIndex];
}

// Détermine le vainqueur d'une manche
function getRoundOutcome(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    return "draw";
  }

  const playerWins =
    (playerChoice === "pierre" && computerChoice === "ciseaux") ||
    (playerChoice === "feuille" && computerChoice === "pierre") ||
    (playerChoice === "ciseaux" && computerChoice === "feuille");

  return playerWins ? "win" : "lose";
}

// Relance l'animation CSS sur les icônes de choix
function triggerPopAnimation(element) {
  element.classList.remove("pop");
  void element.offsetWidth; // force le reflow pour rejouer l'animation
  element.classList.add("pop");
}

// Ajoute une entrée dans l'historique des manches
function addHistoryEntry(playerChoice, computerChoice, outcome) {
  if (roundNumber === 1) {
    historyListEl.innerHTML = "";
  }

  const li = document.createElement("li");
  const outcomeLabel =
    outcome === "win" ? "Gagné" : outcome === "lose" ? "Perdu" : "Égalité";
  const outcomeClass = `result-${outcome}`;

  li.innerHTML = `
    <span>Manche ${roundNumber} : ${ICONS[playerChoice]} vs ${ICONS[computerChoice]}</span>
    <strong class="${outcomeClass}">${outcomeLabel}</strong>
  `;

  historyListEl.prepend(li);
}

// Met à jour l'état de fin de partie (premier à 5 points)
function checkGameOver() {
  if (playerScore === WINNING_SCORE || computerScore === WINNING_SCORE) {
    gameOver = true;
    choiceButtons.forEach((btn) => {
      btn.disabled = true;
    });

    if (playerScore === WINNING_SCORE) {
      resultMessageEl.textContent = "Bravo ! Vous avez remporté la partie (5 points) !";
      resultMessageEl.className = "result-message result-win";
    } else {
      resultMessageEl.textContent = "L'ordinateur remporte la partie (5 points). Essayez encore !";
      resultMessageEl.className = "result-message result-lose";
    }
  }
}

// Joue une manche complète
function playRound(playerChoice) {
  if (gameOver) return;

  const computerChoice = getComputerChoice();
  const outcome = getRoundOutcome(playerChoice, computerChoice);
  roundNumber += 1;

  // Mise à jour visuelle des choix
  playerChoiceDisplay.textContent = ICONS[playerChoice];
  computerChoiceDisplay.textContent = ICONS[computerChoice];
  triggerPopAnimation(playerChoiceDisplay);
  triggerPopAnimation(computerChoiceDisplay);

  // Mise à jour du score et du message
  if (outcome === "win") {
    playerScore += 1;
    resultMessageEl.textContent = `Gagné ! ${playerChoice} bat ${computerChoice}.`;
    resultMessageEl.className = "result-message result-win";
  } else if (outcome === "lose") {
    computerScore += 1;
    resultMessageEl.textContent = `Perdu ! ${computerChoice} bat ${playerChoice}.`;
    resultMessageEl.className = "result-message result-lose";
  } else {
    resultMessageEl.textContent = `Égalité ! Vous avez tous les deux choisi ${playerChoice}.`;
    resultMessageEl.className = "result-message result-draw";
  }

  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;

  addHistoryEntry(playerChoice, computerChoice, outcome);
  checkGameOver();
}

// Réinitialise complètement le jeu
function resetGame() {
  playerScore = 0;
  computerScore = 0;
  roundNumber = 0;
  gameOver = false;

  playerScoreEl.textContent = "0";
  computerScoreEl.textContent = "0";
  playerChoiceDisplay.textContent = "?";
  computerChoiceDisplay.textContent = "?";
  resultMessageEl.textContent = "Choisissez votre coup pour commencer !";
  resultMessageEl.className = "result-message";
  historyListEl.innerHTML = '<li class="history-empty">Aucune manche jouée pour le moment.</li>';

  choiceButtons.forEach((btn) => {
    btn.disabled = false;
  });
}

// Écouteurs d'événements
choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    playRound(button.dataset.choice);
  });
});

resetBtn.addEventListener("click", resetGame);