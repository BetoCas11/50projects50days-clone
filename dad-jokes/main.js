const $paragraphJoke = document.querySelector('article > p');
const $button = document.querySelector('article > section > button');

$button.addEventListener('click', async() => {
    try {
        const res = await fetch('https://icanhazdadjoke.com/', {
            headers: {
                Accept: "text/plain"
            }
        });
        const data = await res.text();
        $paragraphJoke.textContent = data;
    } catch (error) {
        throw new Error({error})
    }
})
