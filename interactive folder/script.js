let secretNumber = Math.trunc(Math.random() * 20) + 1;

let scoreCounter = 20;
let highScore = 0;

const message = function (message) {
  document.querySelector(".message").textContent = message;
};

const score = function (score) {
  document.querySelector(".score").textContent = score;
};

const number = function (number, value) {
  document.querySelector(".number").textContent = number;
  document.querySelector(".number").style.width = value;
};

document.querySelector(".check").addEventListener("click", function () {
  let guess = document.querySelector(".guess").value;

  guess = Number(guess);
  // console.log(guess, typeof guess);
  if (!guess) {
    message("⛔ No number!");
  } else if (guess === secretNumber) {
    message("🎉 Correct Number!");
    document.querySelector("body").style.backgroundColor = "#60b347";
    number(secretNumber, "30rem");

    scoreCounter++;
    scoreCounter <= 20 ? score(scoreCounter) : 20;

    if (scoreCounter > highScore) {
      highScore = scoreCounter <= 20 ? highScore : 20;
      document.querySelector('.highscore').textContent = highScore;
    }
  } else if (guess !== secretNumber) {
    if (scoreCounter > 1) {
      message(guess > secretNumber ? "Too high" : "Too low");
      scoreCounter--;
      score(scoreCounter);
    } else {
      document.querySelector(".message").textContent = "You lose the game!";
      score(0);
    }
  }
});

document.querySelector(".again").addEventListener("click", function () {
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  scoreCounter = 20;
  message("Start guessing...");
  score(scoreCounter);
  document.querySelector("body").style.backgroundColor = "#222";
  document.querySelector(".guess").value = "";
  number("?", "15rem");
});

// console.log(22 > 1 ? 'correct' : 'wrong ');
