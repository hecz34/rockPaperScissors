// Created updateScore() changed event.target to event.currentTarget when calling playRound()

function getComputerChoice() {
  let random = Math.floor(Math.random() * 3) + 1;
  switch (random) {
    case 1:
      return 'rock';
    case 2:
      return 'paper';
    case 3:
      return 'scissors';
  }
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0; 

  const btnContainer = document.querySelector('#btn-container');
  const btnChoices = document.querySelector('#btn-choices');
  const score = document.querySelector('#score');
  const result = document.querySelector('#result');
  updateScore();

  const playAgainBtn = document.createElement('button');
  playAgainBtn.textContent = 'Play Again';
  playAgainBtn.addEventListener('click', () => {
    playAgainBtn.remove();
    btnContainer.append(btnChoices);
    humanScore = 0;
    computerScore = 0;
    updateScore();
    result.textContent = '';
  })

  const buttons = document.querySelectorAll('.choice');
  buttons.forEach((button) => {
    button.addEventListener('click', (event) => {
      playRound(event.currentTarget.textContent, getComputerChoice());
    });
  });

  function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
      result.textContent = 'Tie Nobody Wins';
    }
    else if (
      humanChoice === 'rock' && computerChoice === 'scissors' ||
      humanChoice === 'scissors' && computerChoice === 'paper' ||
      humanChoice === 'paper' && computerChoice === 'rock'
    ) {
      result.textContent = `You Win! ${humanChoice} beats ${computerChoice}`;
      humanScore += 1;
    }
    else {
      result.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
      computerScore += 1;
    }
    updateScore();

    if (humanScore === 5 || computerScore === 5) announceWinner();
  }

  function updateScore() {
    score.textContent = `Player ${humanScore} - ${computerScore} Computer`;
  }

  function announceWinner() {
    btnChoices.remove();
    btnContainer.append(playAgainBtn);

    humanScore === 5 ? result.textContent = '🎊 YOU ARE THE WINNER 🎊': result.textContent = 'GAME OVER YOU LOOSE';
  }
}

playGame();

