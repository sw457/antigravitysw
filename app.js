// Application State
let currentStep = 1;
const totalSteps = 4;
const selections = {
  purpose: "",
  mood: "",
  genre: "",
  difficulty: ""
};

// Steps Configuration
const steps = [
  {
    step: 1,
    title: "책을 읽는 목적을 선택해 주세요.",
    key: "purpose",
    options: ["새로운 지식을 얻고 싶다", "재미있는 이야기를 읽고 싶다", "삶에 도움이 되는 책을 읽고 싶다", "생각의 폭을 넓히고 싶다"]
  },
  {
    step: 2,
    title: "원하는 책 분위기를 선택해 주세요.",
    key: "mood",
    options: ["따뜻한 분위기", "현실적인 분위기", "깊이 있는 분위기", "가볍고 편한 분위기"]
  },
  {
    step: 3,
    title: "선호하는 분야를 선택해 주세요.",
    key: "genre",
    options: ["소설", "에세이", "자기계발", "경제 및 투자", "인문 및 철학", "심리 및 관계"]
  },
  {
    step: 4,
    title: "독서 난이도를 선택해 주세요.",
    key: "difficulty",
    options: ["쉬운 책", "보통 난이도", "깊이 있는 책"]
  }
];

// DOM Elements
const quizCard = document.getElementById("quiz-card");
const resultCard = document.getElementById("result-card");
const questionStepText = document.getElementById("question-step");
const questionTitleText = document.getElementById("question-title");
const optionsGrid = document.getElementById("options-grid");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");
const progressWrapper = document.getElementById("progress-wrapper");
const btnBack = document.getElementById("btn-back");

// Result DOM Elements
const resultBookCover = document.getElementById("book-cover");
const resultBookCoverEmoji = document.getElementById("book-cover-emoji");
const resultBookCoverTitle = document.getElementById("book-cover-title");
const resultBookCoverAuthor = document.getElementById("book-cover-author");
const resultDifficulty = document.getElementById("book-difficulty");
const resultRating = document.getElementById("book-rating");
const resultTitle = document.getElementById("book-title");
const resultAuthor = document.getElementById("book-author");
const resultSummary = document.getElementById("book-summary");
const resultReason = document.getElementById("book-reason");
const subRecommendationsGrid = document.getElementById("sub-recommendations-grid");
const btnRestart = document.getElementById("btn-restart");

// Initialize application
function init() {
  currentStep = 1;
  selections.purpose = "";
  selections.mood = "";
  selections.genre = "";
  selections.difficulty = "";
  
  resultCard.classList.add("hidden");
  quizCard.classList.remove("hidden");
  progressWrapper.classList.remove("hidden");
  
  renderStep();
}

// Render the current step UI
function renderStep() {
  const currentStepData = steps[currentStep - 1];
  
  // Update step and title
  questionStepText.textContent = `Step ${currentStep}`;
  questionTitleText.textContent = currentStepData.title;
  
  // Show or hide back button
  if (currentStep === 1) {
    btnBack.classList.add("hidden");
  } else {
    btnBack.classList.remove("hidden");
  }
  
  // Update progress bar
  const progressPercent = (currentStep / totalSteps) * 100;
  progressFill.style.width = `${progressPercent}%`;
  progressText.textContent = `${currentStep}/${totalSteps}`;
  
  // Clear and render options
  optionsGrid.innerHTML = "";
  currentStepData.options.forEach(option => {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.textContent = option;
    button.addEventListener("click", () => handleSelection(currentStepData.key, option));
    optionsGrid.appendChild(button);
  });
}

// Handle option selection
function handleSelection(key, value) {
  selections[key] = value;
  
  if (currentStep < totalSteps) {
    currentStep++;
    renderStep();
  } else {
    showRecommendation();
  }
}

// Handle going back
function handleBack() {
  if (currentStep > 1) {
    currentStep--;
    // Clear previous step's selection to be clean
    const previousStepData = steps[currentStep - 1];
    selections[previousStepData.key] = "";
    renderStep();
  }
}

// Calculate match and show recommendations (1st, 2nd, 3rd)
function showRecommendation() {
  const recommendedBooks = calculateMatches();
  
  // 1st Rank Book
  const firstBook = recommendedBooks[0];
  resultTitle.textContent = firstBook.title;
  resultAuthor.textContent = `${firstBook.author} 지음`;
  resultSummary.textContent = firstBook.summary;
  resultReason.textContent = firstBook.reason;
  resultDifficulty.textContent = firstBook.difficulty;
  resultRating.textContent = firstBook.rating;
  
  // 1st Cover Mockup
  resultBookCover.style.background = firstBook.coverBg || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
  resultBookCoverEmoji.textContent = firstBook.coverEmoji || "📖";
  resultBookCoverTitle.textContent = firstBook.title;
  resultBookCoverAuthor.textContent = firstBook.author;
  
  // 2nd and 3rd Rank Books
  subRecommendationsGrid.innerHTML = "";
  
  const subBooks = recommendedBooks.slice(1, 3);
  subBooks.forEach((book, index) => {
    const rank = index === 0 ? "2순위 추천" : "3순위 추천";
    const subCard = document.createElement("div");
    subCard.className = "sub-book-card";
    subCard.innerHTML = `
      <div class="sub-book-cover" style="background: ${book.coverBg || 'linear-gradient(135deg, #667eea, #764ba2)'}">
        <div class="sub-book-cover-content">
          <span class="sub-book-cover-emoji">${book.coverEmoji || '📖'}</span>
          <h4 class="sub-book-cover-title">${book.title}</h4>
          <span class="sub-book-cover-author">${book.author}</span>
        </div>
      </div>
      <div class="sub-book-info">
        <div class="sub-book-header">
          <span class="sub-book-rank">${rank}</span>
          <h4 class="sub-book-title">${book.title}</h4>
          <span class="sub-book-author">${book.author} 지음</span>
        </div>
        <p class="sub-book-summary">${book.summary}</p>
        <div class="sub-book-badges">
          <span class="badge badge-difficulty sub-book-badge">${book.difficulty}</span>
          <span class="badge badge-rating sub-book-badge">★ ${book.rating}</span>
        </div>
      </div>
    `;
    subRecommendationsGrid.appendChild(subCard);
  });
  
  // Toggle visibility
  quizCard.classList.add("hidden");
  progressWrapper.classList.add("hidden");
  resultCard.classList.remove("hidden");
}

// Calculate the top 3 closest matching books using scoring
function calculateMatches() {
  const scoredBooks = books.map(book => {
    let score = 0;
    
    // 1 point for each matching attribute
    if (book.purpose === selections.purpose) score++;
    if (book.mood === selections.mood) score++;
    if (book.genre === selections.genre) score++;
    if (book.difficulty === selections.difficulty) score++;
    
    return { book, score };
  });
  
  // Sort by score (descending), then by rating (descending)
  scoredBooks.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return b.book.rating - a.book.rating;
  });
  
  // Return the book objects
  return scoredBooks.map(item => item.book);
}

// Event Listeners
btnRestart.addEventListener("click", init);
btnBack.addEventListener("click", handleBack);

// Start app
window.addEventListener("DOMContentLoaded", init);
