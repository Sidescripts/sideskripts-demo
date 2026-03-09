// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach((element) => observer.observe(element));
} else {
  reveals.forEach((element) => element.classList.add("visible"));
}

// Mobile nav toggle
const navLinks = document.getElementById("nav-links");
const hamburgerBtn = document.getElementById("hamburger-btn");

const closeMobileMenu = () => {
  if (!navLinks || !hamburgerBtn) {
    return;
  }
  navLinks.classList.remove("open");
  hamburgerBtn.classList.remove("is-open");
  hamburgerBtn.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
};

if (navLinks && hamburgerBtn) {
  hamburgerBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburgerBtn.classList.toggle("is-open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 640) {
        closeMobileMenu();
      }
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 640) {
      closeMobileMenu();
    }
  });
}

// Hero card CTA
const reserveSlotBtn = document.getElementById("reserve-slot-btn");
if (reserveSlotBtn) {
  reserveSlotBtn.addEventListener("click", () => {
    document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" });
  });
}

// Appointment form submit
const formWrap = document.getElementById("form-wrap");
const successMsg = document.getElementById("success-msg");
const submitButton = document.getElementById("appointment-submit");

const submitForm = () => {
  if (!formWrap || !successMsg) {
    return;
  }

  const requiredFields = formWrap.querySelectorAll("[required]");
  const firstInvalid = Array.from(requiredFields).find((field) => field.value.trim() === "");

  if (firstInvalid) {
    firstInvalid.reportValidity();
    firstInvalid.focus();
    return;
  }

  formWrap.style.display = "none";
  successMsg.style.display = "block";
};

if (submitButton) {
  submitButton.addEventListener("click", submitForm);
}

// Set min date on date input
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date().toISOString().split("T")[0];
  dateInput.min = today;
}
