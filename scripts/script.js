
// Student Name: Diego Vargas
// Course: CIS 148
// Chapter 10 - Hands-on Exercise 1
// Date: December 12, 2026

// Hamburger menu function
function hamburger() {
    var menu = document.getElementById("menu-links");
    var button = document.getElementById("hamburger-button");

    var isOpen = menu.classList.toggle("menu-open");
    button.setAttribute("aria-expanded", String(isOpen));
}
