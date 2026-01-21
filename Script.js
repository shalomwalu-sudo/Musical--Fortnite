function showSection(id) {
    document.querySelectorAll("section").forEach(sec => {
        sec.classList.add("hidden");
    });
    document.getElementById(id).classList.remove("hidden");
}

function playNote(note) {
    let audio = new Audio("assets/audio/" + note + ".mp3");
    audio.play();
}

function playNoteHighlight(note) {
    playNote(note);

    document.querySelectorAll(".note-dot").forEach(dot => {
        dot.classList.remove("active");
    });

    let dot = document.getElementById("note-" + note);
    if (dot) {
        dot.classList.add("active");
        setTimeout(() => {
            dot.classList.remove("active");
        }, 800);
    }
}

/* Quiz */
const quizData = [
    { note: "c", image: "assets/images/c_note.png" },
    { note: "d", image: "assets/images/d_note.png" },
    { note: "e", image: "assets/images/e_note.png" }
];

let current = 0;

function loadQuiz() {
    document.getElementById("quiz-image").src = quizData[current].image;
    document.getElementById("quiz-result").textContent = "";
}

function checkAnswer(answer) {
    if (answer === quizData[current].note) {
        document.getElementById("quiz-result").textContent = "✅ Correct!";
    } else {
        document.getElementById("quiz-result").textContent = "❌ Try again";
    }

    setTimeout(() => {
        current = (current + 1) % quizData.length;
        loadQuiz();
    }, 1500);
}

document.addEventListener("DOMContentLoaded", loadQuiz);