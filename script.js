let main_b = document.querySelector('#main_b')
let about_b = document.querySelector('#about_b')
let books_b = document.querySelector('#books_b')
let faq_b = document.querySelector('#faq_b')
let contacts_b = document.querySelector('#contacts_b')

let start_but = document.querySelector('#start_but')


document.addEventListener("click", function (e) {
    e.preventDefault();
});

document.addEventListener('DOMContentLoaded', function () {
    const questions = document.querySelectorAll('#question');

    questions.forEach(question => {
        question.addEventListener('click', function () {
            this.classList.toggle('active');
        });
    });
});

function openBook() {
    console.log('Функция openBook вызвана!');
    window.location.href = 'src/book.html';
}

function openBookStory() {
    console.log('Функция openBookStory вызвана!');
    window.location.href = 'src/bookreader.html';
}

document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('#header_titles a');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                const offsetTop = targetElement.offsetTop;

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const links = document.querySelectorAll('#buttons a');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});