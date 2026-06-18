const quotes = [
  "Believe in yourself.",
  "Never give up.",
  "Hard work pays off.",
  "Small steps make big changes.",
  "Success starts with discipline.",
  "Keep learning every day.",
  "Your future depends on what you do today."
];

function showQuote() {
  const randomNumber = Math.floor(Math.random() * quotes.length);

  document.getElementById("quote").innerText = quotes[randomNumber];
}