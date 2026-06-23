// ================================
// Welcome Message
// ================================

window.onload = function () {
    console.log("Welcome to Wahid's Portfolio Website!");
};


// ================================
// Download CV Button
// ================================

const downloadBtn = document.querySelector(".hero-text button");

downloadBtn.addEventListener("click", function () {

    alert("Your CV download will start soon!");

    // Replace "cv.pdf" with your real CV file
    window.open("cv.pdf");

});


// ================================
// Contact Form Validation
// ================================

const form = document.querySelector("form");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = form.querySelector("input[type='text']").value;
    const email = form.querySelector("input[type='email']").value;
    const message = form.querySelector("textarea").value;

    if (name === "" || email === "" || message === "") {

        alert("Please fill in all fields.");

        return;

    }

    alert("Message Sent Successfully!");

    form.reset();

});


// ================================
// Active Navigation Link
// ================================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => item.style.color = "#333");

        this.style.color = "#0077ff";

    });

});


// ================================
// Smooth Scroll
// ================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({

            behavior: "smooth"

        });

    });

});


// ================================
// Scroll To Top Button
// ================================

// Create Button

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

document.body.appendChild(topButton);

// Style

topButton.style.position = "fixed";
topButton.style.bottom = "30px";
topButton.style.right = "30px";
topButton.style.padding = "15px";
topButton.style.border = "none";
topButton.style.background = "#0077ff";
topButton.style.color = "white";
topButton.style.fontSize = "20px";
topButton.style.borderRadius = "50%";
topButton.style.cursor = "pointer";
topButton.style.display = "none";

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", function () {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});


// ================================
// Typing Animation
// ================================

const typingText = document.getElementById("typing-text");

const words = [

    "Front-End Developer",

    "Web Designer",

    "JavaScript Developer",

    "Future Full-Stack Developer"

];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!isDeleting) {

        typingText.textContent = currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1200);

            return;

        }

    } else {

        typingText.textContent = currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);

}

typeEffect();