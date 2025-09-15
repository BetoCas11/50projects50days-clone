const $textInput = document.querySelector('textarea');
const $resultsTags = document.querySelector('section.results-tags');

$textInput.addEventListener('input', (e) => {
    $resultsTags.innerHTML = '';
    const {data, inputType} = e;
    const {value} = e.target;
    const textTransform = value.trim().split(',').filter(item => item != '' && item.trim() );

    textTransform.map(text => {
            $resultsTags.insertAdjacentHTML('beforeend', /*html*/`
                <output>${text}</output>
            `);
    });

    const isEnterKey = data === null && inputType === 'insertLineBreak';
    const isEmptyResults = $resultsTags.innerHTML === '';

    if (isEnterKey && !isEmptyResults) {
        e.target.value = "";
        const $allChoicesElements = [...$resultsTags.children];
        let nextNumberElement = 0;
        intervalPicker($allChoicesElements, nextNumberElement);
    };
    
});

function intervalPicker (choices, conditionalValue) {
    const choiceSize = choices.length;
    const randomChoice = Math.floor(Math.random() * choiceSize);
    choices[randomChoice].classList.add('change-color');

    if (conditionalValue === 50) return;

    setTimeout(() => {
        conditionalValue++;
        choices[randomChoice].classList.remove('change-color');
        intervalPicker(choices, conditionalValue);
    }, 100);
};
