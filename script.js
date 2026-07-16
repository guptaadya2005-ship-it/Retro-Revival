const cover_box = document.querySelector('.cover_box');
const signupLink = document.querySelector('.signup-link');
const loginLink = document.querySelector('.login-link');
const btnPopup = document.querySelector('.btnSignup-popup');
const iconClose = document.querySelector('.icon-close');

function activiteCoverBox() {
    cover_box.classList.add('active')
}

function deactivateCoverBox() {
    cover_box.classList.remove('active')
}

function activitePopup() {
    cover_box.classList.add('active-popup')
}

function deactivatePopup() {
    cover_box.classList.remove('active-popup')
}

loginLink.addEventListener('click', activiteCoverBox);
signupLink.addEventListener('click', deactivateCoverBox);
btnPopup.addEventListener('click', activitePopup);
iconClose.addEventListener('click', deactivatePopup);
