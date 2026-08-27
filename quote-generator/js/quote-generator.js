const quoteText = document.querySelector(".quote-text");
const quoteAuthor = document.querySelector(".quote-author");
const generateBtn = document.querySelector(".generate-btn");
const shareXBtn = document.getElementById("share-x");
const shareWhatsappBtn = document.getElementById("share-whatsapp");
const shareLinkedinBtn = document.getElementById("share-linkedin");
const copyBtn = document.getElementById("copy-btn");
const copyFeedback = document.getElementById("copy-feedback");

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

// Helper to get formatted quote string
function getFullQuoteText() {
  return `${quoteText.textContent} ${quoteAuthor.textContent}`;
}

// ==========================================
// [STEP 4] Share & Copy Functions
// ==========================================
function shareOnX() {
  const text = getFullQuoteText();
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
  window.open(twitterUrl, '_blank', 'noopener,noreferrer');
}

function shareOnWhatsapp() {
  const text = getFullQuoteText();
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
}

function shareOnLinkedin() {
  const text = getFullQuoteText();
  // Using LinkedIn's share endpoint
  const linkedinUrl = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(text)}`;
  window.open(linkedinUrl, '_blank', 'noopener,noreferrer');
}

let copyTimeout;
function copyToClipboard() {
  const text = getFullQuoteText();
  navigator.clipboard.writeText(text).then(() => {
    if (copyFeedback) {
      copyFeedback.classList.add("show");
      clearTimeout(copyTimeout);
      copyTimeout = setTimeout(() => {
        copyFeedback.classList.remove("show");
      }, 2000);
    }
  }).catch((err) => {
    console.error("Failed to copy quote: ", err);
  });
}

// ==========================================
// [STEP 5] Attach Event Listeners
// ==========================================
generateBtn.addEventListener('click', getRandomQuote);
shareXBtn.addEventListener('click', shareOnX);
shareWhatsappBtn.addEventListener('click', shareOnWhatsapp);
shareLinkedinBtn.addEventListener('click', shareOnLinkedin);
copyBtn.addEventListener('click', copyToClipboard);

// ==========================================
// [STEP 6] Initialize on page load
// ==========================================
getRandomQuote();
