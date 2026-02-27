function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

window.onload = function () {
  const numberElement = document.querySelector(".number");
  const cardElement = document.querySelector(".card");

  const suits = ["hearts", "spades", "diamonds", "clubs"];
  const numbers = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];

  const suit = getRandom(suits);
  const number = getRandom(numbers);

  cardElement.classList.add(suit);
  numberElement.textContent = number;
};