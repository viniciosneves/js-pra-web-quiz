// ---- dados: a única coisa que muda pra adicionar/editar perguntas ----
const questions = [
    {
        statement: "Qual é a capital do Brasil?",
        answers: [
            { text: "São Paulo" },
            { text: "Rio de Janeiro" },
            { text: "Brasília", correct: true },
            { text: "Tocantins" },
            { text: "Paraná" },
            { text: "Santa Catarina" },
        ],
    },
    {
        statement: "Qual é o menor estado do Brasil?",
        answers: [
            { text: "São Paulo" },
            { text: "Rio de Janeiro" },
            { text: "Sergipe", correct: true },
            { text: "Tocantins" },
            { text: "Paraná" },
            { text: "Santa Catarina" },
        ],
    },
    {
        statement: "Qual é o maior estado do Brasil?",
        answers: [
            { text: "São Paulo" },
            { text: "Rio de Janeiro" },
            { text: "Amazonas", correct: true },
            { text: "Tocantins" },
            { text: "Paraná" },
            { text: "Santa Catarina" },
        ],
    },
];

const POINTS_PER_CORRECT = 10;

// ---- elementos fixos da página ----
const startButton = document.querySelector("#start-quiz");
const finishButton = document.querySelector("#finish-quiz");
const nextButton = document.querySelector("#next-question");
const scoreboard = document.querySelector(".quiz__scoreboard");
const scoreValue = document.querySelector("#score");
const content = document.querySelector("#quiz-content");
const questionTemplate = document.querySelector("#question-template");
const answerTemplate = document.querySelector("#answer-template");

// ---- estado ----
let currentIndex = 0;
let totalScore = 0;

// monta a pergunta a partir do dado e substitui o que estiver na tela.
// clonar o <template> é mais limpo e seguro que montar HTML com string.
function renderQuestion(index) {
    const { statement, answers } = questions[index];
    const questionNode = questionTemplate.content.cloneNode(true);

    questionNode.querySelector(".quiz__question-number").textContent =
        `Questão ${index + 1} de ${questions.length}`;
    questionNode.querySelector(".quiz__question-text").textContent = statement;

    const answersContainer = questionNode.querySelector(".quiz__answers");
    answers.forEach((answer) => {
        const answerNode = answerTemplate.content.cloneNode(true);
        answerNode.querySelector(".quiz__answer-text").textContent = answer.text;
        if (answer.correct) {
            answerNode.querySelector(".quiz__answer").dataset.correct = "";
        }
        answersContainer.appendChild(answerNode);
    });

    // só uma pergunta no DOM por vez: o tamanho do DOM não cresce com o nº de perguntas
    content.replaceChildren(questionNode);
}

startButton.addEventListener("click", () => {
    startButton.classList.add("quiz__btn--hidden");
    renderQuestion(currentIndex);
});

// UM listener pra todas as perguntas (event delegation): o submit borbulha até o content
content.addEventListener("submit", (event) => {
    event.preventDefault();

    const selected = event.submitter;
    const isCorrect = selected.hasAttribute("data-correct");

    selected.classList.add(isCorrect ? "quiz__answer--correct" : "quiz__answer--wrong");
    if (isCorrect) {
        totalScore += POINTS_PER_CORRECT;
    }

    // trava as alternativas e libera o avanço — assim a pessoa vê o feedback antes de trocar
    event.target.querySelectorAll(".quiz__answer").forEach((answer) => {
        answer.setAttribute("disabled", "");
    });

    const isLast = currentIndex === questions.length - 1;
    nextButton.textContent = isLast ? "Ver resultado" : "Próxima";
    nextButton.classList.remove("quiz__btn--hidden");
});

nextButton.addEventListener("click", () => {
    nextButton.classList.add("quiz__btn--hidden");
    currentIndex += 1;

    if (currentIndex < questions.length) {
        renderQuestion(currentIndex);
    } else {
        showResults();
    }
});

function showResults() {
    scoreValue.textContent = totalScore;
    scoreboard.classList.remove("quiz__scoreboard--hidden");
    finishButton.classList.remove("quiz__btn--hidden");
}

// reiniciar sem recarregar a página: mais limpo e instantâneo que location.reload()
finishButton.addEventListener("click", restart);

function restart() {
    currentIndex = 0;
    totalScore = 0;
    content.replaceChildren();
    scoreValue.textContent = "0";
    scoreboard.classList.add("quiz__scoreboard--hidden");
    finishButton.classList.add("quiz__btn--hidden");
    startButton.classList.remove("quiz__btn--hidden");
}
