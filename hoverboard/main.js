const $containerGrid = document.querySelector('main ul');
const allColors = ['#e74c3c', '#8e44ad', '#3498db', '#e67e22', '#2ecc71'];

$containerGrid.addEventListener('mouseover', (e) => {
    if (e.target.closest('li.item-square')) {
        const randomItem = Math.floor(Math.random() * (allColors.length - 1))
        const randomColor = allColors.at(randomItem)
        $containerGrid.style.setProperty('--random-color', randomColor);
    }
});