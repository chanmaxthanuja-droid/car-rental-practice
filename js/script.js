
// DriveNow Website JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // Current year in footer
    const footer = document.querySelector("footer p");

    if (footer) {
        footer.innerHTML =
            `© ${new Date().getFullYear()} DriveNow. All Rights Reserved.`;
    }

    // Navigation active link
    const currentPage = window.location.pathname.split("/").pop();

    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function (link) {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });

    // Explore Cars button
    const exploreButton = document.querySelector(".primary-button");

    if (exploreButton) {
        exploreButton.addEventListener("click", function () {
            console.log("Explore Cars clicked!");
        });
    }

});

// Booking Form Validation

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    const pickupDate = document.getElementById("pickupDate");
    const returnDate = document.getElementById("returnDate");
    const bookingMessage = document.getElementById("bookingMessage");

    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    pickupDate.min = localToday;
    returnDate.min = localToday;

    pickupDate.addEventListener("change", function () {
        returnDate.min = pickupDate.value;

        if (returnDate.value && returnDate.value < pickupDate.value) {
            returnDate.value = "";
        }
    });

    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (returnDate.value <= pickupDate.value) {
            bookingMessage.textContent =
                "Return date must be after the pickup date.";
            bookingMessage.style.color = "red";
            return;
        }

        bookingMessage.textContent =
            "Your booking request form is valid! Demo only - no booking was sent.";
        bookingMessage.style.color = "green";

        bookingForm.reset();
        returnDate.min = localToday;
    });
}

// Contact Form Demo

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const contactMessage = document.getElementById("contactMessage");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        contactMessage.textContent =
            "Your message form is valid! Demo only - no message was sent.";

        contactMessage.style.color = "green";

        contactForm.reset();

    });
}
