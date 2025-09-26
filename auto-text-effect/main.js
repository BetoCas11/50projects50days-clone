const $textEffect = document.querySelector('header h1');
const $timeInput = document.querySelector('section input[type=number]');
const paragraph = 'We Love Programming!';
const letters = paragraph.split('');
let currentParagraph = '';
let index = 0;
let timeStep = 1;

document.addEventListener('DOMContentLoaded', showLetter);
$timeInput.addEventListener('change', (e) => {
    e.target.value != 0 ? timeStep = e.target.value : timeStep = 1;
});

function showLetter(){
    if (currentParagraph.length === 20) {
        currentParagraph = '' ;
        index = 0;
    }
    
    setTimeout(() => {
        currentParagraph += letters.at(index); 
        $textEffect.textContent = currentParagraph;
        index++;
        showLetter();
    }, (300 / timeStep));
};