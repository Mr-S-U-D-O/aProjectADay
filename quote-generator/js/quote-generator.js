const quoteText = document.querySelector(".quote-text");
const quoteAuthor = document.querySelector(".quote-author");
const generateBtn = document.querySelector(".generate-btn");
const tweetBtn = document.querySelector(".tweet-btn");


const quotes = [
  {
    text: "The greatest glory in living lies not in never falling, but in rising every time we fall.",
    author: "Nelson Mandela"
  },
  {
    text: "The way to get started is to quit talking and begin doing.",
    author: "Walt Disney"
  },
  {
    text: "Your time is limited, so don't waste it living someone else's life.",
    author: "Steve Jobs"
  },
  {
    text: "If life were predictable it would cease to be life, and be without flavor.",
    author: "Eleanor Roosevelt"
  },
  {
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon"
  },
  {
    text: "Spread love everywhere you go. Let no one ever come to you without leaving happier.",
    author: "Mother Teresa"
  },
  {
    text: "Always remember that you are absolutely unique. Just like everyone else.",
    author: "Margaret Mead"
  }
];
// Variable to keep track of the last shown index to avoid consecutive duplicates
let lastQuoteIndex = -1;
// ==========================================
// [STEP 3] Function to generate a new quote
// ==========================================
function getRandomQuote() {
  let randomIndex;
  
  // Ensure we don't pick the same quote twice in a row if there are multiple quotes
  do {
    randomIndex = Math.floor(Math.random() * quotes.length);
  } while (randomIndex === lastQuoteIndex && quotes.length > 1);
  lastQuoteIndex = randomIndex;
  const selectedQuote = quotes[randomIndex];
  // Update the text content of HTML elements
  quoteText.textContent = `"${selectedQuote.text}"`;
  quoteAuthor.textContent = `- ${selectedQuote.author}`;
}
// ==========================================
// [STEP 4] Function to tweet the current quote
// ==========================================
function tweetQuote() {
  const currentQuote = quoteText.textContent;
  const currentAuthor = quoteAuthor.textContent;
  
  // Twitter intent URL allows sharing pre-filled text
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `${currentQuote} ${currentAuthor}`
  )}`;
  
  // Open Twitter in a new browser tab/window
  window.open(twitterUrl, '_blank');
}
// ==========================================
// [STEP 5] Attach Event Listeners
// ==========================================
// Trigger a new quote whenever the 'Generate Quote' button is clicked
generateBtn.addEventListener('click', getRandomQuote);
// Trigger Twitter share whenever the 'Tweet' button is clicked
tweetBtn.addEventListener('click', tweetQuote);
// ==========================================
// [STEP 6] Initialize on page load
// ==========================================
// Display a random quote immediately when the script runs (replaces placeholder HTML text)
getRandomQuote();
