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