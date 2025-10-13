const $containerResponses = document.querySelector('article form');
const $sectionContainer = document.querySelector('main section');
const [header, article, button] = $sectionContainer.children;

const templateProp = 'question';
let allAnswersUser = [];
let allAnswers = [];
const createQuestion = ({question, options, correctAnswer}) => {
    return [question, options, correctAnswer];
};
const questions = {
    'question1': createQuestion({question: 'Which language runs in a web browser?', options: ['Java', 'C', 'Python', 'JavaScript'], correctAnswer: 'JavaScript'}),
    'question2': createQuestion({question: 'What does CSS stand for?', options: ['Central Style Sheets', 'Cascading Style Sheets', 'Cascading Simple Sheets', 'Cars SUVs Sailboats'], correctAnswer: 'Cascading Style Sheets'}),
    'question3': createQuestion({question: 'What does HTML stand for?', options: ["Hypertext Markup Language","Hypertext Markdown Language","Hyperloop Machine Language","Helicopters Terminals Motorboats Lamborginis"], correctAnswer: 'Hypertext Markup Language'}),
    'question4': createQuestion({question: 'What year was JavaScript launched?', options: ["1996","1995","1994","none of the above"], correctAnswer: '1995'})
};
const lengthforAllQuestions = Object.entries(questions).length;
let counterQuestion = 1;


document.addEventListener('DOMContentLoaded', () => {updateUI(); counterQuestion++;});
$containerResponses.addEventListener('submit', (e) => {
    e.preventDefault();
    const resUser = e.target.querySelector('input[type=radio]:checked + label').textContent;
    allAnswersUser.push(resUser);
    nextQuestion(questions[(templateProp + counterQuestion)]);
});
button.addEventListener('click', (e) => {if (e.target.textContent === 'Reload') location.reload()});

function nextQuestion(){
    if (counterQuestion > lengthforAllQuestions) {
        return endQuiz();
    };
    updateUI();
    counterQuestion++;
};

function updateUI(currentQuestion = questions[(templateProp + counterQuestion)]){
    const form = article.querySelector('form');
    const [question, options, correctAnswer] = currentQuestion;
    allAnswers.push(correctAnswer);

    header.children[0].textContent = question;
    form.setHTMLUnsafe('');
    options.forEach((item, index) => {
        form.insertAdjacentHTML('beforeend', /*html*/ `
            <fieldset> <input type="radio" id=${`response-${index+1}`} name="question" required><label for=${`response-${index+1}`}>${item}</label> </fieldset>
        `);
    });
};

function endQuiz(){
    const correctQuestions = allAnswers.filter((item, index) => item === allAnswersUser[index]);
    header.children[0].textContent = `You answered ${correctQuestions.length}/${lengthforAllQuestions} questions correctly`;
    article.remove();
    button.textContent = 'Reload';
}