const startQuizButton = document.querySelector("#start-quiz");
const finishQuizButton = document.querySelector("#finish-quiz")

const scoreBoard = document.querySelector('.quiz__scoreboard')
const score = document.querySelector('#score')

const question1 = document.querySelector("#question-1");
const question2 = document.querySelector("#question-2");
const question3 = document.querySelector("#question-3");

startQuizButton.addEventListener('click', () => {
    console.log('quiz iniciado')
    startQuizButton.classList.add('quiz__btn--hidden')
    question1.classList.remove('quiz__question--hidden')
});

let totalScore = 0;

question1.addEventListener('submit', (event) => {
    event.preventDefault()
    console.log('questão 1 enviada')

    const isCorrect = event.submitter.hasAttribute('data-correct')
    console.log('marcou a certa?', isCorrect)

    if (isCorrect) {
        event.submitter.classList.add('quiz__answer--correct')
        totalScore = totalScore + 10
    } else {
        event.submitter.classList.add('quiz__answer--wrong')
    }
    
    question1.querySelectorAll('.quiz__answer').forEach(answer => {
        answer.setAttribute('disabled', true)
    })

    question2.classList.remove('quiz__question--hidden')
});

question2.addEventListener('submit', (event) => {
    event.preventDefault()
    console.log('questão 2 enviada')
    const isCorrect = event.submitter.hasAttribute('data-correct')
    console.log('marcou a certa?', isCorrect)
    if (isCorrect) {
        event.submitter.classList.add('quiz__answer--correct')
        totalScore = totalScore + 10
    } else {
        event.submitter.classList.add('quiz__answer--wrong')
    }
    question2.querySelectorAll('.quiz__answer').forEach(answer => {
        answer.setAttribute('disabled', true)
    })

    question3.classList.remove('quiz__question--hidden')
});

question3.addEventListener('submit', (event) => {
    event.preventDefault()
    console.log('questão 3 enviada')
    const isCorrect = event.submitter.hasAttribute('data-correct')
    console.log('marcou a certa?', isCorrect)
    if (isCorrect) {
        event.submitter.classList.add('quiz__answer--correct')
        totalScore = totalScore + 10
    } else {
        event.submitter.classList.add('quiz__answer--wrong')
    }
    question3.querySelectorAll('.quiz__answer').forEach(answer => {
        answer.setAttribute('disabled', true)
    })


    score.textContent = totalScore

    scoreBoard.classList.remove('quiz__scoreboard--hidden')

    finishQuizButton.classList.remove('quiz__btn--hidden')
});

finishQuizButton.addEventListener('click', () => {
    window.location.reload()
})