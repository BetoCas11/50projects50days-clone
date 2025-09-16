const $glassWater = document.querySelector("div.glass__water");
const $glassWaterRemained = document.querySelector("div.glass__water .glass__info span");
const $glassPercentage = $glassWater.querySelector('section.glass__percentage');
const $litersContainer = document.querySelector('section.change-liters');
let propertyPercentage = $glassWater.style;
const styleByClass = 'percentage-of-liters--selected';
const $allOptions = [...document.querySelectorAll('div.percentage-of-liters')];

$litersContainer.addEventListener('click', (e) => {
    if (e.target.closest('div.percentage-of-liters')) {
        const currentElement = e.target;
        const isExistClass = (element) => element.classList.contains(styleByClass);
        currentElement.classList.toggle(styleByClass);


        const lastIndexOption = $allOptions.findLastIndex(item => isExistClass(item));
        const totalGlases =  $allOptions.slice(0, lastIndexOption + 1);

        totalGlases.forEach((item) => {
            return item.classList.add(styleByClass);
        });

        if (isExistClass(currentElement)) {
            currentElement.classList.add(styleByClass);

            const curretnPosition = $allOptions.findIndex(item => item === currentElement);
            const nextElements = $allOptions.slice((curretnPosition + 1), $allOptions.length);

            nextElements.forEach(item => {
                return item.classList.remove(styleByClass);
            })
        }

        const selectedGlasses = [...document.querySelectorAll(`.${styleByClass}`)].length;
        propertyPercentage.setProperty('--size-blockSize', `${selectedGlasses * 100 / $allOptions.length}%`);
        $glassPercentage.textContent = `${selectedGlasses * 100 / $allOptions.length}%`;
        $glassWaterRemained.textContent = 2 - ((Number($glassPercentage.textContent.slice(0, $glassPercentage.textContent.length-1)) * 2) / 100);
    }
})
