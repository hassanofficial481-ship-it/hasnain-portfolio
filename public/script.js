
/* ==============================
   MOBILE NAVIGATION
============================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


/* ==============================
   TYPING ANIMATION
============================== */

const typingText = document.getElementById("typingText");

if (typingText) {

  const roles = [
    "Front-End Developer",
    "Shopify Developer",
    "Junior Backend Developer",
    "Virtual Assistant"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeEffect() {

    const currentRole = roles[roleIndex];

    charIndex += deleting ? -1 : 1;

    typingText.textContent =
      currentRole.substring(0, charIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && charIndex === currentRole.length) {
      deleting = true;
      speed = 1500;

    } else if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }

  typeEffect();
}


/* ==============================
   PROFESSIONAL SCROLL REVEAL
============================== */

const revealElements = document.querySelectorAll(
  ".reveal, .reveal-left, .reveal-right, .reveal-up, .reveal-scale"
);

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("visible");
  });

}


/* ==============================
   CURRENT YEAR
============================== */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* ==============================
   CONTACT FORM - IMPROVED
============================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

  contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const status = document.getElementById("formStatus");
    const button = document.getElementById("submitBtn");

    if (!status || !button) {
      console.error("Contact form elements are missing.");
      return;
    }

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    status.textContent = "Sending your message...";
    button.disabled = true;

    try {

      const response = await fetch("/api/contact", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },

        body: JSON.stringify({
          name,
          email,
          subject,
          message
        })

      });

      // Read response safely
      const responseText = await response.text();

      let result;

      try {
        result = JSON.parse(responseText);
      } catch {
        throw new Error(
          response.status === 404
            ? "Contact API route not found. Backend deployment needs checking."
            : "Server returned an invalid response."
        );
      }

      if (!response.ok || !result.success) {

        throw new Error(
          result.message || "Unable to send your message."
        );

      }

      status.textContent =
        result.message || "Your message has been sent successfully!";

      status.style.color = "#16a34a";

      contactForm.reset();

    } catch (error) {

      console.error("Contact form error:", error);

      status.textContent =
        error.message || "Unable to send message. Please try again.";

      status.style.color = "#ef4444";

    } finally {

      button.disabled = false;

    }

  });

}
