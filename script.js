
// Welcome message in the browser console
console.log("Welcome to Michaela's Portfolio!");

// Smooth navigation when clicking menu links
document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function() {
        console.log("Navigation clicked: " + link.textContent);
    });
});

// Button interaction
const exploreButton = document.querySelector('.btn');

exploreButton.addEventListener('click', function() {
    console.log("Welcome! Thank you for visiting my portfolio.");
});

// Current year in the footer
const footer = document.querySelector('footer p');

footer.textContent = "© " + new Date().getFullYear() +
    " Michaela Sandugan | Personal Portfolio";
