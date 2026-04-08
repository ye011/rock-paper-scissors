function getComputerChoice(){
    const randomNum = Math.floor(Math.random() * 3);
    if (randomNum == 0) {
        return 'rock';
    } else if (randomNum == 1) {
        return 'paper';
    } else {
        return 'scissors';
    }
}
function getHumanChoice(){
    let humanChoice = prompt('Enter rock, paper, or scissors:').toLowerCase();
    while (humanChoice !== 'rock' && humanChoice !== 'paper' && humanChoice !== 'scissors') {
    humanChoice = prompt('Invalid choice. Plese choose rock, paper, or scissors')
    }
    return humanChoice;
}
        let humanScore = 0;
        let computerScore = 0;
function playRound(humanChoice, computerChoice){
    if (humanChoice == computerChoice) {
        console.log('It\'s a tie!');
    } 
    if (
        (humanChoice === 'rock' && computerChoice === 'paper') || 
        (humanChoice === 'paper' && computerChoice === 'rock') ||
        (humanChoice === 'scissors' && computerChoice === 'paper')
    ) {
        console.log('You win!');
        humanScore += 1;
    } else {
        console.log('You lose.');
        computerScore += 1;
    }
}
function checkWinner() {
    if (humanScore == computerScore) {
        alert(`Final score - You: ${humanScore} | Computer: ${computerScore}. It's a tie`);
        return;
    }
    else if (humanScore < computerScore) {
        alert(`Final score - You: ${humanScore} | Computer: ${computerScore}. You lose!`);
        return;
    } else {
        alert(`Final score - You: ${humanScore} | Computer: ${computerScore}. You win!`);
        return;
    }
}
function playGame() {
    for (let i = 0; i < 5; i++) {
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }
    checkWinner();
}

playGame();