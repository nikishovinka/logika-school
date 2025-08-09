let container_main = document.querySelector(".main")
let container_start = document.querySelector(".start")
let container_start_h3 = document.querySelector("h3")
let question_field = document.querySelector(".question")
let answer_buttons = document.querySelectorAll(".answer")
let start_button = document.querySelector(".start-btn")

const questions = [
    {
        question: "Який моб може телепортуватися?",
        answers: ["Павук", "Зомбі", "Скелет", "Кріпер", "Ендермен"],
        correct: 4
    },
    {
        question: "Який блок використовується для створення зірок у Краї?",
        answers: ["Блок свитка", "Обсидіан", "Книжкова полиця", "Пісок душ", "Камінь"],
        correct: 0
    },
    {
        question: "Яка їжа потрібна для приручення вовка",
        answers: ["Бар'єр", "Коріння", "Блок команд", "Бедрок", "Всі варіанти вірні"],
        correct: 4
    },
    {
        question: "Який предмет потрібен для створення порталу в Край?",
        answers: ["Вогняна куля", "Вогонь", "Кремень та сталь", "Лава та вода", "Око Краю"],
        correct: 2
    },
    {
        question: "Яка максимальна кількість сердець у гравця без ефектів?",
        answers: ["10", "15", "20", "25", "30"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;

start_button.addEventListener("click", () => {
    container_start.style.display = "none";
    container_main.style.display = "flex";
    loadQuestion(currentQuestion);
});

function loadQuestion(index) {
    if (index >= questions.length) {
        // Кінець гри
        question_field.innerHTML = `Гру завершено! Ваш рахунок: ${score}/${questions.length}`;
        document.querySelector(".ans-row").innerHTML = "";
        return;
    }

    const q = questions[index];
    question_field.innerHTML = q.question;
    
    answer_buttons.forEach((btn, i) => {
        btn.innerHTML = q.answers[i];
        btn.onclick = () => checkAnswer(i);
    });
}

function checkAnswer(selectedIndex) {
    const q = questions[currentQuestion];
    if (selectedIndex === q.correct) {
        score++;
        answer_buttons[selectedIndex].style.backgroundColor = "#4CAF50";
    } else {
        answer_buttons[selectedIndex].style.backgroundColor = "#f44336";
        answer_buttons[q.correct].style.backgroundColor = "#4CAF50";
    }

    // Блокуємо кнопки після вибору
    answer_buttons.forEach(btn => {
        btn.style.pointerEvents = "none";
    });

    setTimeout(() => {
        currentQuestion++;
        resetButtons();
        loadQuestion(currentQuestion);
    }, 1500);
}

function resetButtons() {
    answer_buttons.forEach(btn => {
        btn.style.backgroundColor = "#727272";
        btn.style.pointerEvents = "auto";
    });
}