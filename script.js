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
  score.textContent = `Player ${humanScore} - ${computerScore} Computer`;
  const result = document.querySelector('#result');

  const playAgainBtn = document.createElement('button');
  playAgainBtn.textContent = 'Play Again';
  playAgainBtn.addEventListener('click', () => {
    playAgainBtn.remove();
    btnContainer.append(btnChoices);
    humanScore = 0;
    computerScore = 0;
    score.textContent = `Player ${humanScore} - ${computerScore} Computer`;
    result.textContent = '';
  })

  const buttons = document.querySelectorAll('.choice');
  buttons.forEach((button) => {
    button.addEventListener('click', (event) => {
      playRound(event.target.textContent, getComputerChoice());
    });
  });

  function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    // let result = document.querySelector('#result');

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
    score.textContent = `Player ${humanScore} - ${computerScore} Computer`;

    if (humanScore === 5 || computerScore === 5) announceWinner();
  }

  function announceWinner() {
    btnChoices.remove();
    btnContainer.append(playAgainBtn);
    // Create eventListener for play again button.

    humanScore === 5 ? result.textContent = '🎊 YOU ARE THE WINNER 🎊': result.textContent = 'GAME OVER YOU LOOSE';
  }
}

playGame();

