document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("primaryNav");
  const navLinks = navbar.querySelectorAll(".nav-link");
  const navbarCollapse = document.getElementById("navbarContent");
  const currentYearEl = document.getElementById("currentYear");
  const contactForm = document.getElementById("contactForm");
  const formSuccessAlert = document.getElementById("formSuccess");

  const toggleNavbarScrolled = () => {
    if (window.scrollY > 60) {
      navbar.classList.add("navbar-scrolled");
    } else {
      navbar.classList.remove("navbar-scrolled");
    }
  };

  toggleNavbarScrolled();

  window.addEventListener("scroll", toggleNavbarScrolled);

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const navCollapseInstance = bootstrap.Collapse.getInstance(navbarCollapse);
      if (navCollapseInstance) {
        navCollapseInstance.hide();
      }
    });
  });

  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      const form = event.target;
      form.classList.add("was-validated");

      const nameInput = form.querySelector("#name");
      const messageInput = form.querySelector("#message");
      const validName = !!nameInput.value.trim() && nameInput.value.trim().length >= 2;
      const validMessage =
        !!messageInput.value.trim() && messageInput.value.trim().length >= 10;

      if (!form.checkValidity() || !validName || !validMessage) {
        event.preventDefault();
        event.stopPropagation();
        if (!validName) {
          nameInput.setCustomValidity("Please enter your name.");
        } else {
          nameInput.setCustomValidity("");
        }
        if (!validMessage) {
          messageInput.setCustomValidity("Please enter a longer message.");
        } else {
          messageInput.setCustomValidity("");
        }
        return;
      }

      event.preventDefault();
      formSuccessAlert.classList.remove("d-none");
      formSuccessAlert.focus({ preventScroll: true });
      form.reset();
      form.classList.remove("was-validated");
    });
  }

  const animatedElements = document.querySelectorAll("[data-animate]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = entry.target;
          const animationType = element.dataset.animate;
          element.classList.add("animate");
          if (animationType === "slide-right") {
            element.classList.add("slide-right-in");
          }
          observer.unobserve(element);
        }
      });
    },
    {
      rootMargin: "0px 0px -10% 0px",
      threshold: 0.15,
    }
  );

  animatedElements.forEach((element) => observer.observe(element));
});
