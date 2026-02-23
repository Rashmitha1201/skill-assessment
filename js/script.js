const params = new URLSearchParams(window.location.search);
const subject = params.get("subject");
const mode = params.get("mode");

const questionsBox = document.getElementById("questionsBox");
const subjectTitle = document.getElementById("subjectTitle");
const progressBar = document.getElementById("progressBar");

if (questionsBox && subject) {

subjectTitle.innerText = subject.toUpperCase() + " TEST";

const allQuestions = JSON.parse(localStorage.getItem("questions")) || [];
const questions = allQuestions.filter(q => q.subject === subject);

questions.forEach((q, i) => {
questionsBox.innerHTML +=
"<p><b>" + (i+1) + ". " + q.question + "</b></p>" +
'<label><input type="radio" name="q'+i+'" value="a"> '+q.a+'</label><br>' +
'<label><input type="radio" name="q'+i+'" value="b"> '+q.b+'</label><br><br>';
});

if (mode === "exam") {
let time = 60;
const timer = document.getElementById("timer");

const interval = setInterval(function(){
time--;
timer.innerText = "Time Left: " + time + " sec";
progressBar.style.width = ((60-time)/60)*100 + "%";

if(time <= 0){
clearInterval(interval);
document.getElementById("quizForm").submit();
}
},1000);
}

document.getElementById("quizForm").addEventListener("submit", function(e){
e.preventDefault();

let score = 0;

questions.forEach(function(q,i){
const selected = document.querySelector('input[name="q'+i+'"]:checked');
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

const scoreText = document.getElementById("scoreText");
if(scoreText){
const score = localStorage.getItem("lastScore") || 0;
scoreText.innerText = "Your Score: " + score;
}
