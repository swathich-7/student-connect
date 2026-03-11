// Explore Colleges button scroll
document.addEventListener("DOMContentLoaded", function () {

    const exploreBtn = document.querySelector(".hero button");
    const collegeSection = document.querySelector(".colleges");

    if (exploreBtn) {
        exploreBtn.addEventListener("click", function () {
            collegeSection.scrollIntoView({
                behavior: "smooth"
            });
        });
    }

});


// Navbar link active effect
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(l => l.classList.remove("active"));

        this.classList.add("active");
    });
});


// Simple alert when clicking event cards
const events = document.querySelectorAll(".event");

events.forEach(eventCard => {
    eventCard.addEventListener("click", function () {

        const eventName = this.querySelector("h3").innerText;

        alert("You selected event: " + eventName);
    });
});