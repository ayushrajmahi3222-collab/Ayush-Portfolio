/* =====================================================
   AYUSH RAJ PORTFOLIO
   JAVASCRIPT
===================================================== */


/* =========================
   TYPING EFFECT
========================= */

const typingElement =
    document.getElementById("typing");

const typingWords = [

    "Aspiring AI/ML Developer",

    "B.Tech CSE Student",

    "Problem Solver",

    "Web Development Learner",

    "Future AI Engineer"

];

let wordIndex = 0;

let characterIndex = 0;

let deleting = false;


function typeEffect() {

    const currentWord =
        typingWords[wordIndex];


    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(
                0,
                characterIndex + 1
            );

        characterIndex++;


        if (
            characterIndex ===
            currentWord.length
        ) {

            deleting = true;

            setTimeout(
                typeEffect,
                1500
            );

            return;
        }

    }

    else {

        typingElement.textContent =
            currentWord.substring(
                0,
                characterIndex - 1
            );

        characterIndex--;


        if (characterIndex === 0) {

            deleting = false;

            wordIndex =
                (wordIndex + 1) %
                typingWords.length;

        }

    }


    setTimeout(
        typeEffect,
        deleting ? 45 : 75
    );

}


typeEffect();



/* =========================
   MOBILE MENU
========================= */

const menuBtn =
    document.getElementById("menuBtn");

const navMenu =
    document.getElementById("navMenu");


menuBtn.addEventListener(
    "click",
    () => {

        navMenu.classList.toggle(
            "active"
        );

    }
);


/* Close mobile menu */

document
    .querySelectorAll("#navMenu a")
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                navMenu.classList.remove(
                    "active"
                );

            }
        );

    });



/* =========================
   IMAGE LIGHTBOX
========================= */

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxTitle =
    document.getElementById("lightboxTitle");

const closeLightboxButton =
    document.getElementById(
        "closeLightbox"
    );


function openImage(
    imagePath,
    title
) {

    lightboxImage.src =
        imagePath;

    lightboxTitle.textContent =
        title;

    lightbox.classList.add(
        "active"
    );

    document.body.style.overflow =
        "hidden";

}


function closeLightbox() {

    lightbox.classList.remove(
        "active"
    );

    document.body.style.overflow =
        "";

}


closeLightboxButton.addEventListener(
    "click",
    closeLightbox
);


/* Click outside image */

lightbox.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            lightbox
        ) {

            closeLightbox();

        }

    }
);


/* Escape key */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key ===
            "Escape"
        ) {

            closeLightbox();

        }

    }
);



/* =========================
   CONTACT FORM
========================= */

const contactForm =
    document.getElementById(
        "contactForm"
    );

const formMessage =
    document.getElementById(
        "formMessage"
    );


contactForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            document.getElementById(
                "name"
            ).value;


        formMessage.textContent =
            `Thanks ${name}! Your message has been received. Please connect with me through email or LinkedIn.`;


        contactForm.reset();

    }
);