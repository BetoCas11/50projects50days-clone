const $canvas = document.querySelector('.lienzo');
const $containerTools = document.querySelector('section.custom-tools');
const $colorPicker = $containerTools.querySelector('input[type=color]');

const ctx = $canvas.getContext('2d');
let sizeLine,
backgroundStryle;

$canvas.width = 700;
$canvas.height = 650;
let isDrawning = false;

$canvas.addEventListener('mousedown', startPath);
$canvas.addEventListener('mousemove', initPath);
$canvas.addEventListener('mouseup', finishPath);

$containerTools.addEventListener('click', (e) => {
    if (e.target.closest('button')) {
        const $inputNumber = document.querySelector('input[type=number]');
        handleButtons(e.target.textContent, {element: $inputNumber, size: Number($inputNumber.value) } );
    };
});

$colorPicker.addEventListener('change', (e) => {
    backgroundStryle = e.target.value;
});

function startPath (e){
    const {button, offsetX, offsetY} = e;
    
    if(button === 0){
        isDrawning = true;
        ctx.beginPath();
        ctx.moveTo(offsetX, offsetY);
    }
};

function initPath(e){
    const { offsetX: posX, offsetY: posY} = e;
    if (isDrawning) {
        
        ctx.lineWidth = sizeLine || 10;
        ctx.strokeStyle = backgroundStryle || 'black';
        ctx.lineTo(posX, posY);
        ctx.stroke();
    }
};

function finishPath(e){
    isDrawning = false;
    ctx.closePath();
};

function handleButtons(button, {element, size}){
    switch (button) {
        case "X":
            ctx.reset();
            break;
        case "+":
            element.value = size + Number(element.step);
            sizeLine = element.value * 2;
            break;
        case "-":
            if (element.min != element.value) {
                element.value = size - Number(element.step);
                sizeLine = element.value * 2;
            };
            break;
        default:
            break;
    }
};