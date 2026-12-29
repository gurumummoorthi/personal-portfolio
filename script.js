
// Select the contact form
const contactForm = document.getElementById("contact-form");

// Listen for form submission
contactForm.addEventListener("submit", function(event) {

    // Prevent normal page refresh
    event.preventDefault();

    // Get user input
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // Your actual email address goes here
    const yourEmail = "YOUR_EMAIL@gmail.com";

    // Create email content
    const subject = encodeURIComponent(
        "Portfolio Contact from " + name
    );

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message
    );

    // Open the visitor's email application
    const mailtoLink =
        `mailto:${yourEmail}?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;

    // Display confirmation
    document.getElementById("form-status").textContent =
        "Your email application is opening. Please send the message there.";

});
