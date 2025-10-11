const $sectionContainer = document.querySelector('main section');
const $buttonSubmit = document.querySelector('footer button');

$sectionContainer.addEventListener('click', handleRating);
$buttonSubmit.addEventListener('click', sendReview);

function handleRating(e){
    if (e.target.closest('figure')) {
        const previousElementWithClass = document.querySelector('figure.selected-rating');
        const curretnElement = e.target.closest('figure');
        if (previousElementWithClass != curretnElement) {
            previousElementWithClass.classList.remove('selected-rating');
            curretnElement.classList.add('selected-rating');
        };
    }
};

function sendReview(e) {
    const reviewText = document.querySelector('figure.selected-rating').children[1].children[0].textContent;
    updateUI(reviewText);
};

function updateUI(rating){
    const [header, div, footer] = $sectionContainer.children;
    header.setHTMLUnsafe(/*html*/`
        <p class='heart'>♥</p>
        <strong>Thank You!</strong>
    `);
    div.setHTMLUnsafe(/*html*/`
        <strong>Feedback: ${rating}</strong>
    `);
    footer.setHTMLUnsafe(/*html*/`
        <p>We'll use your feedback to improve our customer support</p>
    `);
};