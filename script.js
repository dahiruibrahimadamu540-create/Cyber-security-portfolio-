// Welcome message
window.addEventListener("load", function() {
console.log("Welcome to Ibrahim's Portfolio!");
});

// Navigation message
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(function(link) {
link.addEventListener("click", function() {
console.log("You clicked: " + link.textContent);
});
});