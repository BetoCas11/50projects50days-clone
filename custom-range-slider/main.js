const $inputRange = document.querySelector('section input[type=range]');
const stylePosition = document.querySelector('section:has(input[type=range])').style;

$inputRange.addEventListener('input', changeValue);

function changeValue (e){
    const {value} = e.target;
    $inputRange.previousElementSibling.children[0].textContent = value;
    stylePosition.setProperty('--input-range-value', `${value}%`)
};