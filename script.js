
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
    typingText.textContent = currentRole.substring(0, charIndex);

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
   CONTACT FORM - BACKEND EMAIL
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
      console.error("Contact form status or button is missing.");
      return;
    }

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    status.textContent = "Sending message...";
    button.disabled = true;

    try {
      const response = await fetch(
        "http://localhost:3000/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            subject,
            message
          })
        }
      );

      const result = await response.json();

      status.textContent = result.message;

      if (response.ok && result.success) {
        contactForm.reset();
      }

    } catch (error) {
      console.error("Contact form error:", error);
      status.textContent = "Server connection failed. Please try again.";

    } finally {
      button.disabled = false;
    }
  });
}
3