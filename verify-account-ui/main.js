const $containerInput = document.querySelector('section form');
const $firstInput = document.querySelector('input[type=number]');

document.addEventListener('DOMContentLoaded', () => $firstInput.focus());

$containerInput.addEventListener('input', (e) => {
    if (e.target.closest('input[type=number]')) {
        const {data, inputType} = e;
        const currentInput = e.target;
        currentInput.value = data || currentInput.value;
        if (currentInput.nextElementSibling && currentInput.value.length != 0) currentInput.nextElementSibling.focus();
        if (inputType === 'deleteContentBackward' && currentInput.previousElementSibling) currentInput.previousElementSibling.focus();
    }
})