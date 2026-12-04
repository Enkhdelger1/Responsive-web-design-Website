const navLinks = document.querySelectorAll(".nav-link");
const navbarCollapse = document.querySelector(".navbar-collapse");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (navbarCollapse.classList.contains("show")) {

            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);

            if (bsCollapse) {
                bsCollapse.hide();
            }
        }
    });
});

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function() {

    if (window.scrollY > 50) {
        navbar.style.padding = "10px 0";
        navbar.style.background = "rgba(11, 7, 21, 0.98)";
    } else {
        navbar.style.padding = "18px 0";
        navbar.style.background = "rgba(11, 7, 21, 0.92)";
    }
});

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", function() {

    let currentSection = "";

    sections.forEach(function(section) {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;
        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});

const revealElements = document.querySelectorAll(
    ".section-heading, .about-card, .project-card, .education-content"
);

revealElements.forEach(function(element) {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {
        if (entry.isIntersecting) {

            entry.target.classList.add("active-reveal");

            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {
    observer.observe(element);
});

const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.innerHTML =
        "© " + new Date().getFullYear() +
        " Enkhdelger Altansukh. Designed and developed with passion.";
}

console.log("Welcome to Enkhdelger's Portfolio!");
console.log("Website successfully loaded.");