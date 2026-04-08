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
function geHumanChoice(){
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
        return 'It\'s a tie!';
    } 
    if (
        (humanChoice === 'rock' && computerChoice === 'paper') || 
        (humanChoice === 'papaer' && computerChoice === 'rock') ||
        (humanChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'You win!'
    } else {
        return 'You lose.'
    }
}
