// =========================
// Portfolio JavaScript
// =========================


// =========================
// Button Click
// =========================

const button = document.querySelector(".btn");

button.addEventListener("click", function () {
    console.log("Contact button clicked!");
});


// =========================
// Smooth Scrolling
// =========================

const links = document.querySelectorAll('a[href^="#"]');

links.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const target = document.querySelector(
            link.getAttribute("href")
        );

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// =========================
// Welcome Message
// =========================

window.addEventListener("load", function () {

    console.log("Welcome to my portfolio website!");

});
document.addEventListener("dblclick", function() { document.body.style.backgroundColor = "lightblue"; });
document.getElementById('darkModeToggle');

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('Switch-Theme');
});