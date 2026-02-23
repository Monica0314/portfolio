document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    const roles = [
        "Java Full-Stack Developer",
        "Spring Boot Developer",
        "Secure Application Designer"
    ];

    const typingElement = document.querySelector(".typing");

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const current = roles[roleIndex];
        typingElement.textContent = current.substring(0, charIndex);

        if (!isDeleting && charIndex < current.length) {
            charIndex++;
            setTimeout(typeEffect, 100);
        } else if (!isDeleting && charIndex === current.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1200);
        } else if (isDeleting && charIndex > 0) {
            charIndex--;
            setTimeout(typeEffect, 60);
        } else {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(typeEffect, 200);
        }
    }

    typeEffect();
});