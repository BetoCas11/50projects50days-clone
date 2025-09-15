const $timeBackground = document.querySelector('time');
const $timeText = document.querySelector('time > span');
const blurPorperty = getComputedStyle($timeBackground).getPropertyValue('--blur-size');
let blurSize = Number(blurPorperty.slice(0, 2));
let updatePorcentage = 0;

document.addEventListener("DOMContentLoaded", () => {
    loadingImg('increment', updatePorcentage, 100, 30);
    loadingImg('hidden-Effect', blurSize, 0, 120);
});


function loadingImg (changeVar, varValue, conditionalValue, time) {
    if (varValue === conditionalValue) return;

    setTimeout(()=> {
        changeVar === 'increment' ? 
        (() => {
            varValue++;
            $timeText.style.setProperty('--opacity-text', `${varValue}%`);
            $timeText.textContent = `${varValue}%`;
        })() 
            : 
        (() => {
            varValue--;
            $timeBackground.style.setProperty('--blur-size', `${varValue}px`);
            })() ;
        loadingImg(changeVar, varValue, conditionalValue, time);
    }, time )
};