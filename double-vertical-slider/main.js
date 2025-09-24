const $containerSlider = document.querySelector('main');
const sizeTranslate = $containerSlider.style;
let incrementTranslate = 0;
const resetProperty = (vbsize, initValue) => {
    sizeTranslate.setProperty('--translate-slider', vbsize);
    incrementTranslate = initValue;
};

$containerSlider.addEventListener('click', (e) => {
    if (e.target.closest('button')) {
        handleEventButton(e.target.parentElement);
    }
});


function handleEventButton(element){

    if (element.classList.contains('btn-down')) {
        incrementTranslate -= 100;
        incrementTranslate < 0 ?  resetProperty(`-300vb`, 300) : sizeTranslate.setProperty('--translate-slider', `-${incrementTranslate}vb`);
    } else{
        incrementTranslate += 100;
        incrementTranslate > 300 ? resetProperty('0vb', 0): sizeTranslate.setProperty('--translate-slider', `-${incrementTranslate}vb`);
    }
}