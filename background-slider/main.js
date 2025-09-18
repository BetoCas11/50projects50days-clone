const $containerBackground = document.querySelector('main');
const $clipMask = $containerBackground.querySelector('section');
let currentPosition = 0;
const listImg = ['photo-1549880338-65ddcdfd017b.jpg',  'photo-1511593358241-7eea1f3c84e5.jpg', 'photo-1495467033336-2effd8753d51.jpg', 'photo-1522735338363-cc7313be0ae0.jpg','photo-1559087867-ce4c91325525.jpg'];

const hasClassCombinator = (classList, parentClass, childrenClass) => {
    return classList[0] === parentClass || classList[1] === childrenClass;
};

$clipMask.addEventListener('click', (e) => {
    if (e.target.closest('button')) {
        const {classList} = e.target;
        const isButtonRight = hasClassCombinator(classList, 'slider-right', 'fa-arrow-right');
        const isButtonLeft = hasClassCombinator(classList, 'slider-left', 'fa-arrow-left');

        handleButtons(isButtonLeft, isButtonRight);

        $containerBackground.style.setProperty('--img-src', `url('./assests/${listImg[currentPosition]}')`);
    }
});

function handleButtons(isButtonLeft, isButtonRight) {
    if ((isButtonLeft && currentPosition != 0) || currentPosition === 0 && !isButtonRight) {
        currentPosition--;
        currentPosition < 0 ? currentPosition = listImg.length-1 : null;
    } else if((isButtonRight && currentPosition < listImg.length-1) || currentPosition ===  listImg.length-1 && !isButtonLeft){
        currentPosition++;
        currentPosition ===  listImg.length ? currentPosition = 0 : null; 
    }
}

