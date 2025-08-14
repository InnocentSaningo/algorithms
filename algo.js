// Sample sentence (ends with a period)
let sentence = "This is an example sentence.";

// Initialize counters
let charCount = 0;
let wordCount = 0;
let vowelCount = 0;

// Vowel checker
const vowels = "aeiouAEIOU";

// Go through each character
for (let i = 0; i < sentence.length; i++) {
  const char = sentence[i];

  // Count characters (including space and period)
  charCount++;

  // Count vowels
  if (vowels.includes(char)) {
    vowelCount++;
  }

  // Count words: if the current character is a space, it indicates a word ended
  if (char === " ") {
    wordCount++;
  }
}

// Add 1 to wordCount to count the last word before the period
wordCount++;

console.log("Length of sentence:", charCount);
console.log("Number of words:", wordCount);
console.log("Number of vowels:", vowelCount);
