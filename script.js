/**
 * Portfolio Interactivity Module
 * Provides hamburger menu, smooth scrolling, project filtering, lightbox, and form validation
 */

// ============================================================================
// 1. HAMBURGER MENU TOGGLE
// ============================================================================

/**
 * Toggles the navigation menu visibility
 * @function toggleMenu
 * @returns {void}
 */
function toggleMenu() {
  const navMenu = document.getElementById("nav-menu");
  const hamburger = document.getElementById("hamburger-btn");

  if (!navMenu || !hamburger) {
    console.error("Navigation menu or hamburger button not found");
    return;
  }

  navMenu.classList.toggle("active");
  hamburger.setAttribute(
    "aria-expanded",
    hamburger.getAttribute("aria-expanded") === "true" ? "false" : "true",
  );

  console.log("Menu toggled. Is active:", navMenu.classList.contains("active"));
}

/**
 * Closes the mobile menu
 * @function closeMenu
 * @returns {void}
 */
function closeMenu() {
  const navMenu = document.getElementById("nav-menu");
  const hamburger = document.getElementById("hamburger-btn");

  if (navMenu && hamburger) {
    navMenu.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    console.log("Menu closed");
  }
}

/**
 * Initializes hamburger menu event listeners
 * @function initHamburgerMenu
 * @returns {void}
 */
function initHamburgerMenu() {
  const hamburger = document.getElementById("hamburger-btn");
  const navLinks = document.querySelectorAll("#nav-menu a");

  if (!hamburger) {
    console.warn("Hamburger button not found");
    return;
  }

  // Toggle menu on hamburger click
  hamburger.addEventListener("click", toggleMenu);

  // Close menu when a nav link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (event) => {
    const nav = document.querySelector("nav");
    if (nav && !nav.contains(event.target) && hamburger !== event.target) {
      closeMenu();
    }
  });

  // Close menu on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  console.log("Hamburger menu initialized");
}

// ============================================================================
// 2. SMOOTH SCROLLING
// ============================================================================

/**
 * Handles smooth scrolling for navigation links
 * @function initSmoothScroll
 * @returns {void}
 */
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");

      // Skip skip-link and other non-section links
      if (href === "#" || href.startsWith("#skip")) {
        return;
      }

      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        e.preventDefault();

        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        // Update URL without triggering navigation
        window.history.pushState(null, "", href);

        console.log("Scrolled to:", targetId);
      }
    });
  });

  console.log("Smooth scroll initialized");
}

// ============================================================================
// 3. PROJECT FILTERING
// ============================================================================

/**
 * Filters projects by category
 * @function filterProjects
 * @param {string} category - The category to filter by (e.g., 'all', 'ecommerce', 'tools')
 * @returns {void}
 */
function filterProjects(category) {
  const articles = document.querySelectorAll(".projects-container article");
  let visibleCount = 0;

  if (!articles.length) {
    console.error("No project articles found");
    return;
  }

  articles.forEach((article) => {
    const projectCategory = article.getAttribute("data-category");

    if (category === "all" || projectCategory === category) {
      article.style.display = "block";
      article.classList.add("fade-in");
      visibleCount++;
    } else {
      article.style.display = "none";
      article.classList.remove("fade-in");
    }
  });

  // Update active button
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.classList.remove("active");
    if (btn.getAttribute("data-filter") === category) {
      btn.classList.add("active");
    }
  });

  console.log(`Filtered projects by: ${category}. Visible: ${visibleCount}`);
}

/**
 * Initializes project filtering
 * @function initProjectFiltering
 * @returns {void}
 */
function initProjectFiltering() {
  const filterBtns = document.querySelectorAll(".filter-btn");

  if (!filterBtns.length) {
    console.warn("No filter buttons found");
    return;
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-filter");
      filterProjects(category);
    });
  });

  // Initialize with 'all' by default
  filterProjects("all");

  console.log("Project filtering initialized");
}

// ============================================================================
// 4. LIGHTBOX FOR PROJECT IMAGES
// ============================================================================

/**
 * Opens the lightbox with image
 * @function openLightbox
 * @param {string} imageSrc - The image source URL
 * @param {string} imageAlt - The image alt text
 * @returns {void}
 */
function openLightbox(imageSrc, imageAlt) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  if (!lightbox || !lightboxImg) {
    console.error("Lightbox elements not found");
    return;
  }

  lightboxImg.src = imageSrc;
  lightboxImg.alt = imageAlt;
  if (lightboxCaption) {
    lightboxCaption.textContent = imageAlt;
  }

  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  console.log("Lightbox opened for:", imageAlt);
}

/**
 * Closes the lightbox
 * @function closeLightbox
 * @returns {void}
 */
function closeLightbox() {
  const lightbox = document.getElementById("lightbox");

  if (lightbox) {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "auto";
    console.log("Lightbox closed");
  }
}

/**
 * Initializes lightbox functionality
 * @function initLightbox
 * @returns {void}
 */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const closeBtn = document.querySelector(".lightbox-close");
  const projectImages = document.querySelectorAll(".projects-container img");

  if (!lightbox) {
    console.warn("Lightbox not found");
    return;
  }

  // Close lightbox on close button
  if (closeBtn) {
    closeBtn.addEventListener("click", closeLightbox);
  }

  // Close lightbox on background click
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Close lightbox on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
    }
  });

  // Add click event to images
  projectImages.forEach((img) => {
    img.addEventListener("click", () => {
      openLightbox(img.src, img.alt);
    });
    img.style.cursor = "pointer";
  });

  console.log("Lightbox initialized for", projectImages.length, "images");
}

// ============================================================================
// 5. FORM VALIDATION
// ============================================================================

/**
 * Validates email format
 * @function isValidEmail
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if email is valid
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validates form fields in real-time
 * @function validateField
 * @param {HTMLElement} input - The input field to validate
 * @returns {boolean} - True if field is valid
 */
function validateField(input) {
  const value = input.value.trim();
  const feedback = input.parentElement.querySelector(".field-feedback");

  let isValid = false;
  let message = "";

  // Check if field is empty
  if (!value) {
    message = `${input.labels[0]?.textContent || input.name} is required`;
    isValid = false;
  } else if (input.type === "email") {
    // Validate email
    if (!isValidEmail(value)) {
      message = "Please enter a valid email address";
      isValid = false;
    } else {
      isValid = true;
    }
  } else if (input.type === "text" || input.tagName === "TEXTAREA") {
    // Check minimum length
    if (value.length < 2) {
      message = "This field must be at least 2 characters";
      isValid = false;
    } else {
      isValid = true;
    }
  } else {
    isValid = value.length > 0;
  }

  // Update UI feedback
  if (feedback) {
    feedback.textContent = message;
    feedback.className = "field-feedback";
    if (!isValid && value) {
      feedback.classList.add("error");
    } else if (isValid) {
      feedback.classList.add("success");
    }
  }

  input.classList.remove("input-valid", "input-invalid");
  if (isValid) {
    input.classList.add("input-valid");
  } else if (value) {
    input.classList.add("input-invalid");
  }

  console.log(`Field ${input.name} validation:`, isValid);
  return isValid;
}

/**
 * Validates entire form
 * @function validateForm
 * @returns {boolean} - True if all fields are valid
 */
function validateForm() {
  const form = document.getElementById("contact-form");

  if (!form) {
    console.error("Contact form not found");
    return false;
  }

  const inputs = form.querySelectorAll("input, textarea");
  let allValid = true;

  inputs.forEach((input) => {
    if (!validateField(input)) {
      allValid = false;
    }
  });

  console.log("Form validation result:", allValid);
  return allValid;
}

/**
 * Handles form submission
 * @function handleFormSubmit
 * @param {Event} e - The submit event
 * @returns {void}
 */
function handleFormSubmit(e) {
  e.preventDefault();

  if (!validateForm()) {
    console.warn("Form has validation errors");
    alert("Please fix the errors in the form");
    return;
  }

  const form = document.getElementById("contact-form");
  const formData = new FormData(form);

  // Log form data (in production, send to server)
  const data = {
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  };

  console.log("Form submitted with data:", data);

  // Show success message
  alert("Thank you for your message! I will get back to you soon.");

  // Reset form
  form.reset();
  form.querySelectorAll("input, textarea").forEach((input) => {
    input.classList.remove("input-valid", "input-invalid");
  });
  form.querySelectorAll(".field-feedback").forEach((feedback) => {
    feedback.textContent = "";
    feedback.className = "field-feedback";
  });

  console.log("Form reset after submission");
}

/**
 * Initializes form validation
 * @function initFormValidation
 * @returns {void}
 */
function initFormValidation() {
  const form = document.getElementById("contact-form");
  const inputs = form?.querySelectorAll("input, textarea");

  if (!form) {
    console.warn("Contact form not found");
    return;
  }

  // Real-time validation on input change
  inputs.forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => validateField(input));
  });

  // Form submission
  form.addEventListener("submit", handleFormSubmit);

  console.log("Form validation initialized");
}

// ============================================================================
// 6. INITIALIZATION
// ============================================================================

/**
 * Initializes all interactivity when DOM is ready
 * @function initializePortfolio
 * @returns {void}
 */
function initializePortfolio() {
  console.log("=== Portfolio Initialization Started ===");

  // Initialize all features
  try {
    initHamburgerMenu();
  } catch (error) {
    console.error("Error initializing hamburger menu:", error);
  }

  try {
    initSmoothScroll();
  } catch (error) {
    console.error("Error initializing smooth scroll:", error);
  }

  try {
    initProjectFiltering();
  } catch (error) {
    console.error("Error initializing project filtering:", error);
  }

  try {
    initLightbox();
  } catch (error) {
    console.error("Error initializing lightbox:", error);
  }

  try {
    initFormValidation();
  } catch (error) {
    console.error("Error initializing form validation:", error);
  }

  console.log("=== Portfolio Initialization Complete ===");
}

// ============================================================================
// 7. DOM READY
// ============================================================================

// Initialize when DOM is loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializePortfolio);
} else {
  // DOM is already ready
  initializePortfolio();
}

// Export functions for manual testing (optional)
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    toggleMenu,
    closeMenu,
    filterProjects,
    openLightbox,
    closeLightbox,
    validateField,
    validateForm,
    initializePortfolio,
  };
}
