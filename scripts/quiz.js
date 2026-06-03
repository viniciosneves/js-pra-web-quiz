const startQuizButton = document.querySelector("#start-quiz");
const finishQuizButton = document.querySelector("#finish-quiz")

const scoreBoard = document.querySelector('.quiz__scoreboard')
const score = document.querySelector('#score')

// em vez de pegar questão por questão, pego todas de uma vez.
// assim o código funciona pra 3 ou pra 30 questões sem mudar nada aqui.
const questions = document.querySelectorAll('.quiz__question')

let totalScore = 0;

startQuizButton.addEventListener('click', () => {
    startQuizButton.classList.add('quiz__btn--hidden')
    // questions[0] é a primeira questão da lista
    questions[0].classList.remove('quiz__question--hidden')
});

// o pulo do gato: aquele listener gigante que se repetia 3x vira UM só,
// registrado em cada questão. o "index" diz em qual questão a gente está.
questions.forEach((question, index) => {
    question.addEventListener('submit', (event) => {
        event.preventDefault()

        const isCorrect = event.submitter.hasAttribute('data-correct')

        if (isCorrect) {
            event.submitter.classList.add('quiz__answer--correct')
            totalScore = totalScore + 10
        } else {
            event.submitter.classList.add('quiz__answer--wrong')
        }

        // depois de responder, trava todos os botões dessa questão
        question.querySelectorAll('.quiz__answer').forEach(answer => {
            answer.setAttribute('disabled', true)
        })

        // a próxima questão é a que vem logo depois na lista
        const nextQuestion = questions[index + 1]

        if (nextQuestion) {
            // ainda tem questão pela frente? mostra a próxima
            nextQuestion.classList.remove('quiz__question--hidden')
        } else {
            // não tem próxima = essa era a última. hora de mostrar o placar
            score.textContent = totalScore
            scoreBoard.classList.remove('quiz__scoreboard--hidden')
            finishQuizButton.classList.remove('quiz__btn--hidden')
        }
    });
});

finishQuizButton.addEventListener('click', () => {
    window.location.reload()
})
