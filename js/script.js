document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // TRADUCTION FR / EN
    // =================================

    const languageButton = document.getElementById("language-btn");

    let currentLanguage = localStorage.getItem("portfolioLanguage") || "fr";

    function changeLanguage(language) {
        currentLanguage = language;

        document.querySelectorAll("[data-fr][data-en]").forEach(element => {
            const translation = element.getAttribute(`data-${language}`);

            if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
                element.placeholder = translation;
            } else {
                element.textContent = translation;
            }
        });

        document.documentElement.lang = language;

        if (languageButton) {
            languageButton.textContent = language === "fr" ? "EN" : "FR";
        }

        localStorage.setItem("portfolioLanguage", language);
    }

    if (languageButton) {
        languageButton.addEventListener("click", () => {
            const newLanguage = currentLanguage === "fr" ? "en" : "fr";
            changeLanguage(newLanguage);
        });
    }

    changeLanguage(currentLanguage);


    // =================================
    // SCROLL REVEAL ANIMATION
    // =================================

    const revealElements = document.querySelectorAll(
    "section, .project-card, .hero-intro, .hero-image, " +
    ".about-card, .about-image, .objectives-heading, .objective-card"
);

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    // =================================
    // MENU MOBILE
    // =================================

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }


    // =================================
    // FORMULAIRE EMAILJS
    // =================================

    const contactForm = document.getElementById("contact-form");

    if (contactForm && typeof emailjs !== "undefined") {

        emailjs.init({
            publicKey: "oVmVIc2UUMRYXyHdQ"
        });

        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const honeypot = contactForm.querySelector('input[name="website"]');

            if (honeypot && honeypot.value.trim() !== "") {
                return;
            }

            const status = document.getElementById("form-status");
            const button = contactForm.querySelector('button[type="submit"]');

            button.disabled = true;
            status.textContent = "Envoi en cours...";

            emailjs.sendForm(
                "service_m70oyrp",
                "template_hg3wc3n",
                contactForm
            )
            .then(function() {
                status.textContent = "Votre message a été envoyé avec succès !";
                contactForm.reset();
            })
            .catch(function(error) {
                console.error("Erreur EmailJS :", error);
                status.textContent = "Échec de l'envoi. Veuillez réessayer.";
            })
            .finally(function() {
                button.disabled = false;
            });
        });
    }


    // =================================
    // BOUTON RETOUR EN HAUT
    // =================================

    const backToTop = document.getElementById("back-to-top");

    if (backToTop) {

        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }
        });

        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

});







// ===============================
// LECTEUR AUDIO - MON TEMOIGNAGE
// ===============================

const playButton = document.getElementById("play-testimony");
const voiceAudio = document.getElementById("voice-audio");
const musicAudio = document.getElementById("music-audio");

if (playButton && voiceAudio && musicAudio) {

    musicAudio.volume = 0.15;

    playButton.addEventListener("click", function () {

        if (voiceAudio.paused) {

            voiceAudio.play();
            musicAudio.play();

            playButton.textContent = "❚❚";

        } else {

            voiceAudio.pause();
            musicAudio.pause();

            playButton.textContent = "▶";
        }
    });

    voiceAudio.addEventListener("ended", function () {
        musicAudio.pause();
        musicAudio.currentTime = 0;
        playButton.textContent = "▶";
    });
}