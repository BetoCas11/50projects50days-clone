const socialMediaContainer = 'ul.social__info';

document.addEventListener('DOMContentLoaded', () => {
    totalFollowers({element : `${socialMediaContainer} li:first-child`, initTime : 0, conditionalValue: (12000 / 100)});
    totalFollowers({element : `${socialMediaContainer} li:nth-child(2)`, initTime : 0, conditionalValue: (5000 / 100)});
    totalFollowers({element : `${socialMediaContainer} li:last-child`, initTime : 0, conditionalValue: (7500 / 100)});

});

function totalFollowers ({element, initTime, conditionalValue }) {
    const $itemData = document.querySelector(`${element} time`);
    let currentNumber = Number($itemData.textContent);

    if (initTime  === 100) return;

    setTimeout(() => {
        initTime++;
        // console.log({initTime,  currentNumber});
        $itemData.textContent = (currentNumber + (conditionalValue)) ;
        totalFollowers({element, initTime, conditionalValue});
    }, 10 );

}