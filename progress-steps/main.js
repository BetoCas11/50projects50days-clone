const $buttonsContainer = document.querySelector('main > div');
const $progressBar = document.querySelector('main > ul > div.bar-progress');
const [prev, next] = $buttonsContainer.children;

$buttonsContainer.addEventListener('click', handleSteps);

function handleSteps(e) {
    if (e.target.closest('button')){
        const allItems = [...document.querySelectorAll('main > ul > li')];
        const allItemsbyClass = [...document.querySelectorAll('main > ul > li.step')];
        const firstStep = 1;
        const sizeAllItems = allItems.length;
        const allElementsSteps = sizeAllItems - 1;

        const currentStep = allItemsbyClass.at(-1);
        const sizeProgress = allElementsSteps / (allItemsbyClass.length);
        const $nextStep = currentStep.nextElementSibling;
        const $previousStep = currentStep.previousElementSibling;

        if (($nextStep) && (e.target.textContent === next.textContent)) {
            $nextStep.classList.add('step');
            $progressBar.style.setProperty('--size-bar', `calc(98% / ${sizeProgress})`);
            prev.disabled = false;
            if(parseInt($nextStep.textContent) === sizeAllItems) next.disabled = true;
        } else if ((e.target.textContent === prev.textContent) && $previousStep) {
            currentStep.classList.remove('step');
            next.disabled = false;
            $progressBar.style.setProperty('--size-bar', `calc(98% / ${allElementsSteps / (allItemsbyClass.length - 2)})`);
            if(parseInt($previousStep.textContent) === firstStep) {
                prev.disabled = true;
            };
        }; 

    };
};

