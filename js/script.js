const params = new URLSearchParams(window.location.search);
const subject = params.get("subject");
const mode = params.get("mode");

const questionsBox = document.getElementById("questionsBox");
const navBox = document.getElementById("questionNav");
const subjectTitle = document.getElementById("subjectTitle");

if (questionsBox && subject) {

subjectTitle.innerText = subject.toUpperCase() + " TEST";

const allQuestions = JSON.parse(localStorage.getItem("questions")) || [];
const questions = allQuestions.filter(q => q.subject === subject);

// Sidebar numbers
questions.forEach((q, i) => {
    navBox.innerHTML += `<button class="q-btn" onclick="scrollToQ(${i})">${i+1}</button>`;
});

// Questions
questions.forEach((q, i) => {
    questionsBox.innerHTML +=
    `<div class="question-card mb-4" id="q${i}">
        <p><strong>${i+1}. ${q.question}</strong></p>

        <div class="form-check">
            <input class="form-check-input" type="radio" name="q${i}" value="a" onchange="markAnswered(${i})">
            <label>${q.a}</label>
        </div>

        <div class="form-check">
            <input class="form-check-input" type="radio" name="q${i}" value="b" onchange="markAnswered(${i})">
            <label>${q.b}</label>
        </div>
    </div>`;
});

// Timer
if (mode === "exam") {
    let time = 60;
    const timer = document.getElementById("timer");

    const interval = setInterval(() => {
        time--;
        timer.innerText = time + " sec";

        if (time <= 0) {
            clearInterval(interval);
            document.getElementById("quizForm").submit();
        }
    }, 1000);
}

// Submit
document.getElementById("quizForm").addEventListener("submit", function(e){
    e.preventDefault();

    let score = 0;

    questions.forEach((q,i)=>{
        const selected = document.querySelector(`input[name="q${i}"]:checked`);
        if(selected && selected.value === q.correct){
            score++;
        }
    });

    const user = localStorage.getItem("currentUser") || "Guest";
    const results = JSON.parse(localStorage.getItem("results")) || [];
    results.push({user:user, score:score});
    localStorage.setItem("results", JSON.stringify(results));
    localStorage.setItem("lastScore", score);

    window.location.href = "result.html";
});
}

// Sidebar scroll
function scrollToQ(i){
    document.getElementById("q"+i).scrollIntoView({behavior:"smooth"});
}

// Mark answered
function markAnswered(i){
    document.getElementsByClassName("q-btn")[i].classList.add("answered");
}