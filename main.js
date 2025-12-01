const gameBoard = document.getElementById("gameBoard");
const restartBtn = document.getElementById("restart");


let cardValues = ["🍎", "🍌", "🍇", "🍓", "🍉", "🍋", "🍊", "🍒"];
let gameCards = [...cardValues, ...cardValues]; 
let flippedCards = [];
let lockBoard = false;


function shuffle(array) {
for (let i = array.length - 1; i > 0; i--) {
let j = Math.floor(Math.random() * (i + 1));
[array[i], array[j]] = [array[j], array[i]];
}
return array;
}


function createBoard() {
gameBoard.innerHTML = "";
shuffle(gameCards);


gameCards.forEach((value) => {
const card = document.createElement("div");
card.classList.add("card");
card.dataset.value = value;
card.addEventListener("click", flipCard);
gameBoard.appendChild(card);
});
}


function flipCard() {
if (lockBoard || this.classList.contains("flipped")) return;


this.classList.add("flipped");
this.textContent = this.dataset.value;
flippedCards.push(this);


if (flippedCards.length === 2) {
checkMatch();
}
}


function checkMatch() {
lockBoard = true;
const [card1, card2] = flippedCards;


if (card1.dataset.value === card2.dataset.value) {
card1.classList.add("matched");
card2.classList.add("matched");
flippedCards = [];
lockBoard = false;
} else {
setTimeout(() => {
card1.classList.remove("flipped");
card2.classList.remove("flipped");
card1.textContent = "";
card2.textContent = "";
flippedCards = [];
lockBoard = false;
}, 800);
}
}


restartBtn.addEventListener("click", () => {
flippedCards = [];
lockBoard = false;
createBoard();
});


createBoard();