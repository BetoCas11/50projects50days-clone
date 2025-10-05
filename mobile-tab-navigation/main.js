const $containerArticle = document.querySelector('article');
const setPath = (urlIMG) => $containerArticle.style.setProperty('--path-img', `url(${urlIMG})`);
const allPath = {
    home: 'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1053&q=80',
    work: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1050&q=80',
    blog: 'https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1266&q=80',
    about:'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1351&q=80'
};

$containerArticle.addEventListener('click', (e) => {
    if (e.target.closest('button')) {
        [...document.querySelectorAll('button.selected')].filter(item => item != e.target).forEach(item => item.closest('button').classList.remove('selected'));
        e.target.closest('button').classList.add('selected');
        const buttonText = !e.target.textContent ? e.target.parentElement.textContent.toLowerCase().split(' ').at(0) : e.target.textContent.toLowerCase().split(' ').at(0);
        setPath(allPath[buttonText]);
    }
});