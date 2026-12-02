document.addEventListener("DOMContentLoaded", function() {initQuizPage();});

function initQuizPage() {
var container = document.getElementById("quiz-app");
if (!container) return;

var questions = HARDWARE_DATA.quizQuestions;
var currentIndex = 0;
var userAnswers = {};
var isSubmitted = false;

function renderQuestion() {
var q = questions[currentIndex];
var total = questions.length;
var answeredKeys = Object.keys(userAnswers);
var answeredCount = answeredKeys.length;
var progressPct = (answeredCount / total) * 100;

var optionsHtml = "";
for (var i = 0; i < q.options.length; i++) {
var optText = q.options[i];
var isSelected = userAnswers[q.id] === i;
var extraClass = "";

if (isSelected) {
extraClass = "selected";
}

var badgeHtml = "";
if (isSubmitted) {
if (i === q.correct){
extraClass = "correct";
badgeHtml = '<span style="color: #166534; font-weight: 700;">✔ Correct</span>';} 
else if (isSelected && i !== q.correct) {
extraClass = "wrong";
badgeHtml = '<span style="color: #991B1B; font-weight: 700;">✖ Incorrect</span>';}
}

var letter = String.fromCharCode(65 + i);
optionsHtml += '<div class="quiz-option ' + extraClass + '" data-idx="' + i + '">' +
'<span style="display: flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 50%; border: 1px solid var(--border-color); font-weight: 600; font-size: 0.8rem; background: var(--bg-primary);">' + letter + '</span>' + '<span>' + escapeHtml(optText) + '</span>' + badgeHtml + '</div>';
}

var explanationBox = "";
if (isSubmitted) { explanationBox = '<div class="quiz-explanation">' +
'<strong>Technical Explanation:</strong>' +
'<p style="margin-top: 0.4rem; color: var(--text-secondary);">' + escapeHtml(q.explanation) + '</p>' + '</div>'; }

var submitBtnHtml = "";
if (!isSubmitted && answeredCount === total) {
submitBtnHtml = '<button id="quiz-submit-all-btn" class="btn btn-primary">Submit Quiz</button>';}

var nextBtnHtml = "";
if (isSubmitted && currentIndex < total - 1) {
nextBtnHtml = '<button class="btn btn-secondary btn-sm" id="quiz-next-btn">Next &rarr;</button>';
}

    if (currentIndex < total - 1) {
      nextBtnHtml = '<button class="btn btn-secondary btn-sm" id="quiz-next-btn">Next &rarr;</button>';
    }
var summaryBtnHtml = "";

if (isSubmitted){
 summaryBtnHtml = '<button class="btn btn-primary btn-sm" id="quiz-summary-btn">View Results</button>';
}

var prevDisabled = currentIndex === 0 ? "disabled" : "";


container.innerHTML = '<div class="quiz-container">' +
      '<div class="quiz-progress-bar">' +
        '<div class="quiz-progress-fill" style="width: ' + progressPct + '%;"></div>' +
      '</div>' +
      '<div class="quiz-header">' +
        '<div><span class="badge badge-blue">Question ' + (currentIndex + 1) + ' of ' + total + '</span></div>' +
        '<div style="font-size: 0.85rem; color: var(--text-muted); font-family: var(--font-mono);">Progress: ' + answeredCount + '/' + total + ' Answered</div>' +
      '</div>' +
      '<div class="quiz-question-box">' +
        '<h2 class="quiz-question-text">' + escapeHtml(q.question) + '</h2>' +
        '<div class="quiz-options">' + optionsHtml + '</div>' +
        explanationBox +
      '</div>' +
      '<div style="display: flex; justify-content: space-between; align-items: center; margin-top: 2rem; padding-top: 1rem; border-top: 1px solid var(--border-light);">' +
        '<button class="btn btn-outline btn-sm" id="quiz-prev-btn" ' + prevDisabled + '>&larr; Previous</button>' +
        '<div style="display: flex; gap: 0.5rem;">' +
          submitBtnHtml +
          nextBtnHtml +
          summaryBtnHtml +
        '</div>' +
      '</div>' +
    '</div>';
 
   attachOptionEvents();
}

function attachOptionEvents() {
if (!isSubmitted) {
var options = document.querySelectorAll(".quiz-option");
for (var i = 0; i < options.length; i++) {
options[i].addEventListener("click", function() {
var idx = parseInt(this.getAttribute("data-idx"));
var currentQ = questions[currentIndex];
userAnswers[currentQ.id] = idx; 
renderQuestion();
});
}
}

var prevBtn = document.getElementById("quiz-prev-btn");
if (prevBtn) {
prevBtn.addEventListener("click", function() {
if (currentIndex > 0) {
currentIndex--;
renderQuestion();}
});
}

var nextBtn = document.getElementById(
"quiz-next-btn");

