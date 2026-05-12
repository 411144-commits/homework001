const words = [
  { word: "apple", meaning: "蘋果", pos: "n.", example: "I eat an apple every day." },
  { word: "study", meaning: "學習", pos: "v.", example: "She studies English after school." },
  { word: "teacher", meaning: "老師", pos: "n.", example: "The teacher is kind." },
  { word: "school", meaning: "學校", pos: "n.", example: "We go to school together." },
  { word: "happy", meaning: "快樂的", pos: "adj.", example: "He feels happy today." },
  { word: "book", meaning: "書本", pos: "n.", example: "This book is very interesting." },
  { word: "play", meaning: "玩", pos: "v.", example: "They play soccer after class." },
  { word: "friend", meaning: "朋友", pos: "n.", example: "My friend helps me with homework." },
  { word: "drink", meaning: "喝", pos: "v.", example: "Please drink water." },
  { word: "family", meaning: "家庭", pos: "n.", example: "Her family is very supportive." }
];

const card = document.getElementById("wordCard");
const front = document.getElementById("cardFront");
const meaning = document.getElementById("wordMeaning");
const pos = document.getElementById("wordPOS");
const example = document.getElementById("wordExample");
const indexLabel = document.getElementById("wordIndex");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const wordList = document.getElementById("wordList");
const form = document.getElementById("addWordForm");
const inputWord = document.getElementById("inputWord");
const inputMeaning = document.getElementById("inputMeaning");
const inputPOS = document.getElementById("inputPOS");
const inputExample = document.getElementById("inputExample");

let currentIndex = 0;
let isFlipped = false;

function renderCard() {
  const current = words[currentIndex];
  front.textContent = current.word;
  meaning.textContent = `中文：${current.meaning}`;
  pos.textContent = `詞性：${current.pos}`;
  example.textContent = `例句：${current.example}`;
  indexLabel.textContent = `${currentIndex + 1} / ${words.length}`;
}

function renderWordList() {
  wordList.innerHTML = "";
  words.slice(0, 10).forEach((item, index) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "word-chip";
    chip.textContent = `${index + 1}. ${item.word}`;
    if (index === currentIndex) {
      chip.classList.add("is-active");
    }
    chip.addEventListener("click", () => {
      currentIndex = index;
      isFlipped = false;
      card.classList.remove("is-flipped");
      renderCard();
      updateNavigation();
      renderWordList();
    });
    wordList.appendChild(chip);
  });
}

function updateNavigation() {
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === words.length - 1;
}

function flipCard() {
  isFlipped = !isFlipped;
  card.classList.toggle("is-flipped", isFlipped);
}

card.addEventListener("click", () => {
  flipCard();
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex -= 1;
    isFlipped = false;
    card.classList.remove("is-flipped");
    renderCard();
    updateNavigation();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < words.length - 1) {
    currentIndex += 1;
    isFlipped = false;
    card.classList.remove("is-flipped");
    renderCard();
    updateNavigation();
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const newWord = inputWord.value.trim();
  const newMeaning = inputMeaning.value.trim();
  const newPOS = inputPOS.value.trim();
  const newExample = inputExample.value.trim();

  if (!newWord || !newMeaning || !newPOS || !newExample) {
    return;
  }

  words.push({ word: newWord, meaning: newMeaning, pos: newPOS, example: newExample });
  currentIndex = words.length - 1;
  isFlipped = false;
  card.classList.remove("is-flipped");
  renderCard();
  updateNavigation();
  form.reset();
  inputWord.focus();
  renderWordList();
});

renderCard();
updateNavigation();
renderWordList();
