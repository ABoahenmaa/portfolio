// This makes the hamburger menu function
function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
}

// Fade-in on scroll animation
document.addEventListener("DOMContentLoaded", () => {
    const observerOptions = {
        root: null, // viewport
        rootMargin: "0px",
        threshold: 0.1 // Trigger when 10% of the item is visible
    };

    const fadeInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("fade-in-visible");
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll(".fade-in-element");
    fadeElements.forEach(el => {
        fadeInObserver.observe(el);
    });
});

// Contact Form Submission (Basic)
function handleContactFormSubmit(event) {
    event.preventDefault(); // Prevent default form submission

    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;

    // In a real application, you would send this data to a backend
    // For now, we'll just show a thank you message
    console.log("Contact Form Submitted:", { name, email, message });

    form.reset(); // Clear the form fields
    const thankYouMessage = document.getElementById("thank-you-message");
    thankYouMessage.classList.remove("hidden");
    thankYouMessage.classList.add("visible"); // Add visible class for potential animation

    setTimeout(() => {
        thankYouMessage.classList.remove("visible");
        thankYouMessage.classList.add("hidden");
    }, 5000); // Hide message after 5 seconds
}
