const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".fade-up").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * 60, 320)}ms`;
  observer.observe(element);
});

document.querySelectorAll("[data-newsletter]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    const input = form.querySelector("input");

    if (!input || !button || !input.value.trim()) {
      input?.focus();
      return;
    }

    button.textContent = "Subscribed";
    button.disabled = true;
    input.value = "";

    setTimeout(() => {
      button.textContent = "Subscribe";
      button.disabled = false;
    }, 2200);
  });
});

document.querySelectorAll("[data-contact-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = form.querySelector("button");

    if (!button) {
      return;
    }

    button.textContent = "Message Sent";
    button.disabled = true;

    setTimeout(() => {
      button.textContent = "Send Inquiry";
      button.disabled = false;
      form.reset();
    }, 2200);
  });
});
