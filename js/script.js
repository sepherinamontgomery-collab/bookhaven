// Dynamic Greeting

const greeting = document.getElementById("greeting");

if (greeting) {

    const hour = new Date().getHours();

    let message = "";

    if (hour < 12) {
        message = "☀️ Good Morning, Reader!";
    }

    else if (hour < 18) {
        message = "📖 Good Afternoon, Reader!";
    }

    else {
        message = "🌙 Good Evening, Reader!";
    }

    greeting.textContent = message;

}

// Contact Form Validation

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {

            alert("Please fill in all required fields.");

            return;

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");

            return;

        }

        alert("Thank you for contacting Book Haven!\nWe'll get back to you soon.");

        contactForm.reset();

    });

}