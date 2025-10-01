const $sectionButtons= document.querySelector('section.container-buttons');
const currentCombination = [];

const removeActive = () => {
    const $element = [...document.querySelectorAll('label')].filter(item => item.textContent === currentCombination[0]);

    $element[0].previousElementSibling.children[0].checked = false;
};

const muteArray = (label) => {
    currentCombination.push(label.textContent);
};

const deleteItemGarbage = (label) => {
    const elementInactive = currentCombination.findIndex(item => item === label.textContent);
    currentCombination.splice(elementInactive, 1);
};

$sectionButtons.addEventListener('click', (e) => {
    if (e.target.closest('button[type=button]')) {
        const [input] = e.target.children;
        input.checked = !input.checked;
        const currentLabel = e.target.nextElementSibling;
        const isNewLabel = !currentCombination.some(item => item === currentLabel.textContent);

        isNewLabel ? muteArray(currentLabel) : deleteItemGarbage(currentLabel);

        if (currentCombination.length === 3) {
            removeActive();
            currentCombination.shift();
        };
    }
});