const containerListProjects = document.querySelector('main ul');
const allPathIMG = [
    "1-expanding-cards.webp",
    "2-progress-steps.webp",
    "3-rotating-navigation-animation.webp",
    "4-hidden-search-widget.webp",
    "5-blurry-loading.webp",
    "6-scroll-animation.webp",
    "7-split-landing-page.webp",
    "8-form-wave.webp",
    "9-sound-board.webp",
    "10-dad-jokes.webp",
    "11-event-keycodes.webp",
    "12-faq-collapse.webp",
    "13-random-choice-picker.webp",
    "14-animated-navigation.webp",
    "15-incrementing-counter.webp",
    "16-drink-water.webp",
    "17-movie-app.webp",
    "18-background-slider.webp",
    "19-theme-clock.webp",
    "20-button-ripple-effect.webp",
    "21-drag-n-drop.webp",
    "22-drawing-app.webp",
    "23-kinetic-loader.webp",
    "24-content-placeholder.webp",
    "25-sticky-navbar.webp",
    "26-double-vertical-slider.webp",
    "27-toast-notification.webp",
    "28-github-profiles.webp",
    "29-double-click-heart.webp",
    "30-auto-text-effect.webp",
    "31-password-generator.webp",
    "32-good-cheap-fast.webp",
    "33-notes-app.webp",
    "34-animated-countdown.webp",
    "35-image-carousel.webp",
    "36-hoverboard.webp",
    "37-pokedex.webp",
    "38-mobile-tab-navigation.webp",
    "39-password-strength-background.webp",
    "40-3d-background-boxes.webp",
    "41-verify-account-ui.webp",
    "42-live-user-filter.webp",
    "43-feedback-ui-design.webp",
    "44-custom-range-slider.webp",
    "45-netflix-mobile-navigation.webp",
    "46-quiz-app.webp",
    "47-testimonial-box-switcher.webp",
    "48-random-image-feed.webp",
    "49-todo-list.webp",
    "50-insect-catch-game.webp"
];

document.addEventListener('DOMContentLoaded', insertProjects);

function insertProjects(){
    allPathIMG.forEach((project, index) => {
        const itemComplete = project.split('-');
        const lengthProjectName = itemComplete.length;
        const nameProject = itemComplete.slice(1, lengthProjectName).join(' ').split('.')[0];
        const createPath = `${nameProject}`.split(' ').join('-');
        const capitalise = nameProject.split(' ')[0].charAt(0).toUpperCase() + nameProject.slice(1);
        containerListProjects.insertAdjacentHTML('beforeend', /*html*/`
            <li>
                <figure>
                    <img src=${`./00-assets/${project}`} alt="image-project" loading="lazy">
                    <figcaption>Day ${index + 1}</figcaption>
                </figure>
                <section>
                    <h3>${capitalise}</h3>
                    <a href=${`./${createPath}`} target='_blank'>Live Demo</a>
                </section>
            </li>
        `);
    });
};