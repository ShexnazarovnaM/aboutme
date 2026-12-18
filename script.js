
/* MOBILE MENU */

const menu = document.getElementById("menu");
const navbar = document.getElementById("navbar");

menu.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});


/* TYPING ANIMATION */

const words = [
    "Web Developer",
    "Frontend Developer",
    "Python Programmer",
    "Future Software Engineer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const typing = document.getElementById("typing");
    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typing.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 45 : 100;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1500;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


/* SKILLS PROGRESS ANIMATION */

const skillBars = document.querySelectorAll(".progress-bar");

const skillsSection = document.querySelector("#skills");

let skillsAnimated = false;

function animateSkills() {
    const sectionPosition = skillsSection.getBoundingClientRect();

    if (
        sectionPosition.top < window.innerHeight - 100 &&
        !skillsAnimated
    ) {
        skillBars.forEach(bar => {
            bar.style.width = bar.dataset.width;
        });

        skillsAnimated = true;
    }
}

window.addEventListener("scroll", animateSkills);

animateSkills();


/* SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(
    ".about-container, .skills-box, .project-card, .contact-container"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

revealElements.forEach(element => {
    revealObserver.observe(element);
});


/* CONTACT FORM */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const message = document.getElementById("message");

    message.textContent =
        "Thank you! Your message was submitted in demo mode.";

    contactForm.reset();

});
