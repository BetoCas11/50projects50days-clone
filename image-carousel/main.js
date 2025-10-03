const $sectionSlider =  document.querySelector('section:first-of-type');
const $sectionButtons = document.querySelector('section:last-of-type');
const allImg = ([...$sectionSlider.querySelectorAll('figure')].length - 1) * 100;
let translateCounter = 0;
let isSliderAuto = true;

const changePosition = {
    'prev': () => $sectionSlider.style.setProperty('--move-element', `-${translateCounter}%`),
    'next': () => $sectionSlider.style.setProperty('--move-element', `-${translateCounter}%`)
};
const checkTranslateCounterLimits = (translate) => {
    if (translate > allImg) initCounter(0);
    if (translate < 0) initCounter(allImg);
};
const initCounter = (counter) => {
    translateCounter = counter;
    $sectionSlider.style.setProperty('--move-element', `-${translateCounter}%`);
};

document.addEventListener('DOMContentLoaded', carruselAuto);
$sectionButtons.addEventListener('click', handleButtons);

function carruselAuto(){
        setTimeout(() => {
            if (isSliderAuto) {
                translateCounter += 100;
                $sectionSlider.style.setProperty('--move-element', `-${translateCounter}%`);
                checkTranslateCounterLimits(translateCounter);
            }
            carruselAuto();
        }, 2000);
};

function handleButtons (e){
    if (e.target.closest('button[type=button]')) {
        const currentButton = e.target.textContent.toLowerCase();
        isSliderAuto = false;
        setTimeout(() => isSliderAuto = true, 2000);
        currentButton === 'next' ? translateCounter += 100 : translateCounter -= 100;
        changePosition[currentButton]();

        checkTranslateCounterLimits(translateCounter);

    }
};