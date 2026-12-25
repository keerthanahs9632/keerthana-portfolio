/* ==========================================================================
   BCSL504 Web Technology Lab - Assignment 1
   Multi-Page Resume & Bio-data Website — Keerthana H S
   Shared JavaScript & jQuery File (script.js)
   --------------------------------------------------------------------------
   Interactive Features:
   1. Sticky navbar shadow & active page highlighting
   2. Responsive mobile navigation menu (hamburger toggle)
   3. Light / Dark theme toggle saved in localStorage
   4. Typing effect on the Home page
   5. Scroll reveal animations & scroll-to-top button
   6. Animated Skill progress bars
   7. Category filter buttons (Skills, Projects, Certifications)
   8. Interactive Project, Workshop & Hackathon Details Modal
   9. Contact Form validation (real-time + submit) with character counter
   10. Copy-to-clipboard buttons, Download Resume & Toast notifications
   ========================================================================== */

/* Project Details Data (used by the modal on projects.html) */
const PROJECT_DETAILS = {
  "smart-exit": {
    title: "SmartExit – Secure Digital Hostel Leave and Gate Verification System",
    subtitle: "Academic Project • Java • Spring Boot • MySQL • HTML • CSS • JavaScript",
    summary:
      "A digital hostel leave management system that allows students to apply for leave online, supports approval by the Warden and HOD, and uses QR code verification at the hostel gate.",
    highlights: [
      "Role & Contribution: Backend development and MySQL database.",
      "Online student leave applications.",
      "Warden approval.",
      "HOD approval workflow.",
      "QR code verification at the hostel gate.",
      "Role-based access control.",
      "Digital leave records."
    ],
    tech: ["Java", "Spring Boot", "MySQL", "HTML", "CSS", "JavaScript"],
    duration: "Academic Project • GitHub: github.com/keerthanahs9632/SmartExit"
  }
};

/* Workshop & Hackathon Details Data (used by the modal on certifications.html) */
const CERT_DETAILS = {
  "workshop-golang": {
    title: "Go (Golang) Workshop",
    subtitle: "Workshop Attended",
    summary:
      "Participated in a hands-on workshop introducing Go (Golang) programming fundamentals.",
    highlights: [
      "Category: Technical Workshop",
      "Added as part of continuous learning in software development and programming."
    ],
    tech: ["Go (Golang)", "Workshop"]
  },
  "hackathon-hfh": {
    title: "Hack For Hire",
    subtitle: "Hackathon Participation",
    summary:
      "Participated in the Hack For Hire hackathon to collaborate in a team environment and strengthen practical problem-solving skills.",
    highlights: [
      "Category: Hackathon Participation",
      "Built collaborative experience aligned with teamwork and software development interests."
    ],
    tech: ["Hackathon", "Teamwork", "Problem Solving"]
  }
};

/* Utility: Show a friendly toast message at the bottom right */
function showToast(message) {
  let $container = $("#toastContainer");
  if (!$container.length) {
    $container = $('<div id="toastContainer" class="toast-container" aria-live="polite"></div>');
    $("body").append($container);
  }

  const $toast = $('<div class="toast"></div>').text(message);
  $container.append($toast);

  setTimeout(function () {
    $toast.addClass("show");
  }, 15);

  setTimeout(function () {
    $toast.removeClass("show");
    setTimeout(function () {
      $toast.remove();
    }, 300);
  }, 3000);
}

/* Utility: Escape HTML to safely render user input inside confirmation boxes */
function escapeHtml(text) {
  return $("<div>").text(text).html();
}

/* Utility: Copy text to clipboard with fallback */
function copyToClipboard(text, label) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(text)
      .then(function () {
        showToast(label + " copied: " + text);
      })
      .catch(function () {
        fallbackCopy(text, label);
      });
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const $temp = $("<textarea>").val(text).css({ position: "fixed", left: "-9999px" }).appendTo("body");
  $temp[0].select();
  try {
    document.execCommand("copy");
    showToast(label + " copied: " + text);
  } catch (err) {
    showToast("Could not copy automatically. Please copy manually.");
  }
  $temp.remove();
}

/* ==========================================================================
   Initialize all features when the DOM is ready (jQuery)
   ========================================================================== */
$(document).ready(function () {
  /* ------------------------------------------------------------------------
     1. Highlight Active Navigation Link Automatically
     ------------------------------------------------------------------------ */
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  $(".nav-link").each(function () {
    const href = $(this).attr("href");
    if (href === currentPage) {
      $(this).addClass("active").attr("aria-current", "page");
    } else {
      $(this).removeClass("active").removeAttr("aria-current");
    }
  });

  /* ------------------------------------------------------------------------
     2. Update Footer Year Automatically
     ------------------------------------------------------------------------ */
  $("#currentYear").text(new Date().getFullYear());

  /* ------------------------------------------------------------------------
     3. Light / Dark Theme Toggle (Saved in localStorage)
     ------------------------------------------------------------------------ */
  const THEME_KEY = "bcsl504_portfolio_theme";
  const sunIcon =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
  const moonIcon =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

  function applyTheme(theme) {
    if (theme === "dark") {
      $("html").attr("data-theme", "dark");
      $("#themeToggle").html(sunIcon).attr("aria-label", "Switch to light mode").attr("title", "Switch to light mode");
    } else {
      $("html").removeAttr("data-theme");
      $("#themeToggle").html(moonIcon).attr("aria-label", "Switch to dark mode").attr("title", "Switch to dark mode");
    }
  }

  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem(THEME_KEY) || "light";
  } catch (e) {
    savedTheme = "light";
  }
  applyTheme(savedTheme);

  $("#themeToggle").on("click", function () {
    const isDark = $("html").attr("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    applyTheme(nextTheme);
    try {
      localStorage.setItem(THEME_KEY, nextTheme);
    } catch (e) {
      // Ignore storage restrictions
    }
    showToast("Switched to " + nextTheme + " mode");
  });

  /* ------------------------------------------------------------------------
     4. Responsive Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  const $menuToggle = $("#menuToggle");
  const $navLinks = $("#navLinks");

  $menuToggle.on("click", function (e) {
    e.stopPropagation();
    const isOpen = $navLinks.toggleClass("open").hasClass("open");
    $menuToggle.toggleClass("open", isOpen).attr("aria-expanded", String(isOpen));
  });

  $navLinks.find(".nav-link").on("click", function () {
    $navLinks.removeClass("open");
    $menuToggle.removeClass("open").attr("aria-expanded", "false");
  });

  $(document).on("click", function (e) {
    if (!$(e.target).closest(".navbar").length && $navLinks.hasClass("open")) {
      $navLinks.removeClass("open");
      $menuToggle.removeClass("open").attr("aria-expanded", "false");
    }
  });

  $(window).on("resize", function () {
    if ($(window).width() > 768) {
      $navLinks.removeClass("open");
      $menuToggle.removeClass("open").attr("aria-expanded", "false");
    }
  });

  /* ------------------------------------------------------------------------
     5. Navbar Scroll Shadow & Scroll-to-Top Button
     ------------------------------------------------------------------------ */
  const $navbar = $(".navbar");
  const $scrollTopBtn = $("#scrollTopBtn");

  function handleScroll() {
    const scrollPos = $(window).scrollTop();
    $navbar.toggleClass("scrolled", scrollPos > 16);

    if ($scrollTopBtn.length) {
      if (scrollPos > 260) {
        $scrollTopBtn.css("display", "inline-flex");
      } else {
        $scrollTopBtn.hide();
      }
    }
  }

  $(window).on("scroll", handleScroll);
  handleScroll();

  $scrollTopBtn.on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 450);
  });

  /* ------------------------------------------------------------------------
     6. Typing Effect on Home Page Hero
     ------------------------------------------------------------------------ */
  const $typingTarget = $("#typingText");
  if ($typingTarget.length) {
    const roles = [
      "Computer Science and Engineering Student",
      "Java & Web Technology Enthusiast",
      "Aspiring Software Developer",
      "Problem Solver & Continuous Learner"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeLoop() {
      const currentRole = roles[roleIndex];
      if (!isDeleting) {
        $typingTarget.text(currentRole.substring(0, charIndex + 1));
        charIndex++;
        if (charIndex === currentRole.length) {
          isDeleting = true;
          setTimeout(typeLoop, 1500);
          return;
        }
        setTimeout(typeLoop, 70);
      } else {
        $typingTarget.text(currentRole.substring(0, charIndex - 1));
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(typeLoop, 300);
          return;
        }
        setTimeout(typeLoop, 35);
      }
    }

    typeLoop();
  }

  /* ------------------------------------------------------------------------
     7. Scroll Reveal Animation & Animated Progress Bars
     ------------------------------------------------------------------------ */
  function revealElements() {
    const triggerBottom = $(window).scrollTop() + $(window).height() - 40;

    $(".reveal").each(function () {
      const $el = $(this);
      if ($el.offset().top < triggerBottom) {
        $el.addClass("visible");
      }
    });

    $(".skill-fill").each(function () {
      const $bar = $(this);
      if (!$bar.data("animated") && $bar.offset().top < triggerBottom + 60) {
        const level = $bar.attr("data-level") || "0";
        $bar.css("width", level + "%").data("animated", true);
      }
    });

    $(".gpa-bar-fill").each(function () {
      const $bar = $(this);
      if (!$bar.data("animated") && $bar.offset().top < triggerBottom + 60) {
        const percent = $bar.attr("data-percent") || "0";
        $bar.css("width", percent + "%").data("animated", true);
      }
    });
  }

  $(window).on("scroll", revealElements);
  revealElements();

  /* ------------------------------------------------------------------------
     8. Category Filter Buttons (Skills, Projects, Certifications)
     ------------------------------------------------------------------------ */
  $(".filter-btn").on("click", function () {
    const $btn = $(this);
    const filter = $btn.attr("data-filter");
    const targetSelector = $btn.closest(".filter-bar").attr("data-target") || ".filterable-item";

    $btn.siblings(".filter-btn").removeClass("active");
    $btn.addClass("active");

    $(targetSelector).each(function () {
      const $item = $(this);
      const category = $item.attr("data-category");

      if (filter === "all" || category === filter) {
        $item.stop(true, true).fadeIn(240, function () {
          $item.find(".skill-fill").each(function () {
            const level = $(this).attr("data-level") || "0";
            $(this).css("width", level + "%");
          });
        });
      } else {
        $item.stop(true, true).fadeOut(160);
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. Interactive Modal for Projects & Certifications
     ------------------------------------------------------------------------ */
  const $modal = $("#detailsModal");

  function openModal(item) {
    if (!item || !$modal.length) return;

    $("#modalTitle").text(item.title);
    $("#modalSubtitle").text(item.subtitle);
    $("#modalSummary").text(item.summary);

    const $list = $("#modalHighlights").empty();
    $.each(item.highlights || [], function (_, text) {
      $("<li></li>").text(text).appendTo($list);
    });

    const $tags = $("#modalTags").empty();
    $.each(item.tech || [], function (_, tag) {
      $('<span class="tag tag-primary"></span>').text(tag).appendTo($tags);
    });

    if (item.duration) {
      $("#modalDuration").text("Status: " + item.duration).show();
    } else {
      $("#modalDuration").hide();
    }

    $modal.addClass("open").attr("aria-hidden", "false");
    $("body").css("overflow", "hidden");
    $("#modalCloseBtn").focus();
  }

  function closeModal() {
    if (!$modal.length) return;
    $modal.removeClass("open").attr("aria-hidden", "true");
    $("body").css("overflow", "");
  }

  $(document).on("click", ".view-project-btn", function () {
    const id = $(this).attr("data-project");
    openModal(PROJECT_DETAILS[id]);
  });

  $(document).on("click", ".view-cert-btn", function () {
    const id = $(this).attr("data-cert");
    openModal(CERT_DETAILS[id]);
  });

  $("#modalCloseBtn, #modalDoneBtn").on("click", closeModal);

  $modal.on("click", function (e) {
    if ($(e.target).is($modal)) {
      closeModal();
    }
  });

  $(document).on("keydown", function (e) {
    if (e.key === "Escape") {
      if ($modal.hasClass("open")) closeModal();
      if ($navLinks.hasClass("open")) {
        $navLinks.removeClass("open");
        $menuToggle.removeClass("open").attr("aria-expanded", "false");
      }
    }
  });

  /* ------------------------------------------------------------------------
     10. Education Page: Toggle Semester Details Table
     ------------------------------------------------------------------------ */
  $("#toggleSemesterTable").on("click", function () {
    const $wrapper = $("#semesterTableWrapper");
    const $btn = $(this);
    $wrapper.stop(true, true).slideToggle(280, function () {
      const visible = $wrapper.is(":visible");
      $btn.text(visible ? "Hide Academic Summary Table" : "Show Academic Summary Table");
    });
  });

  /* ------------------------------------------------------------------------
     11. Download Resume Notification & Print Button
     ------------------------------------------------------------------------ */
  $(".download-resume-btn").on("click", function () {
    showToast("Downloading resume (Keerthana_H_S_Resume.pdf)...");
  });

  $("#printPageBtn").on("click", function () {
    window.print();
  });

  /* ------------------------------------------------------------------------
     12. Copy Buttons (Email & Phone)
     ------------------------------------------------------------------------ */
  $(".copy-btn").on("click", function () {
    const value = $(this).attr("data-copy");
    const label = $(this).attr("data-label") || "Value";
    copyToClipboard(value, label);
  });

  /* ------------------------------------------------------------------------
     13. Contact Form Validation (jQuery + intl-tel-input with libphonenumber)
     ------------------------------------------------------------------------ */
  const $contactForm = $("#contactForm");
  if ($contactForm.length) {
    const $name = $("#fullName");
    const $email = $("#email");
    const $phone = $("#phone");
    const $subject = $("#subject");
    const $message = $("#message");
    const $charCount = $("#charCount");
    const $formStatus = $("#formStatus");
    const $phoneHint = $("#phoneHint");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    // Initialize intl-tel-input (supports all countries with flags, search & libphonenumber utils)
    let iti = null;
    const phoneEl = $phone[0];
    if (phoneEl && typeof window.intlTelInput === "function") {
      iti = window.intlTelInput(phoneEl, {
        initialCountry: "in",
        countryOrder: ["in", "us", "gb", "ae", "sg", "au", "ca"],
        separateDialCode: true,
        countrySearch: true,
        strictMode: true,
        formatAsYouType: true
      });
    }

    function getSelectedCountryLabel() {
      if (!iti) return "selected country";
      const country = iti.getSelectedCountry();
      if (!country || !country.name) return "selected country";
      return country.name + " (+" + country.dialCode + ")";
    }

    function updatePhoneHint() {
      if (!$phoneHint.length) return;
      if (!iti) {
        $phoneHint.text("Optional — enter a valid phone number.");
        return;
      }
      const country = iti.getSelectedCountry();
      if (country && country.name) {
        $phoneHint.text("Selected: " + country.name + " (+" + country.dialCode + ")");
      }
    }

    function getItiValidationMessage() {
      const label = getSelectedCountryLabel();
      if (!iti) {
        return "Please enter a valid phone number for " + label + ".";
      }
      const errorCode = iti.getValidationError();
      const errEnum =
        (window.intlTelInput && window.intlTelInput.ValidationError) ||
        (window.intlTelInput && window.intlTelInput.utils && window.intlTelInput.utils.validationError) ||
        {
          INVALID_COUNTRY_CODE: 1,
          TOO_SHORT: 2,
          TOO_LONG: 3,
          IS_POSSIBLE_LOCAL_ONLY: 4,
          INVALID_LENGTH: 5
        };

      if (errorCode === errEnum.TOO_SHORT || errorCode === "TOO_SHORT") {
        return "This phone number is too short for " + label + ".";
      }
      if (errorCode === errEnum.TOO_LONG || errorCode === "TOO_LONG") {
        return "This phone number is too long for " + label + ".";
      }
      if (errorCode === errEnum.INVALID_COUNTRY_CODE || errorCode === "INVALID_COUNTRY_CODE") {
        return "Please select a valid country calling code.";
      }
      if (
        errorCode === errEnum.INVALID_LENGTH ||
        errorCode === errEnum.IS_POSSIBLE_LOCAL_ONLY ||
        errorCode === "INVALID_LENGTH" ||
        errorCode === "IS_POSSIBLE_LOCAL_ONLY"
      ) {
        return "Incomplete or invalid phone number length for " + label + ".";
      }
      return "Please enter a valid phone number for " + label + ".";
    }

    function getFormattedPhone(mode) {
      if (!iti) return $phone.val().trim();
      const rawVal = $phone.val().trim();
      if (!rawVal) return "";

      if (mode === "NATIONAL") {
        // formatAsYouType keeps the input in clean national format without duplicating dial code
        return rawVal.replace(/^\+\d+\s*/, "");
      }

      // INTERNATIONAL mode: build crisp "+<dialCode> <national>" string
      const country = iti.getSelectedCountry();
      const national = rawVal.replace(/^\+\d+\s*/, "");
      try {
        const e164 = iti.getNumber();
        if (country && country.dialCode && national) {
          return "+" + country.dialCode + " " + national;
        }
        if (e164) return e164;
      } catch (e) {
        if (country && country.dialCode && national) {
          return "+" + country.dialCode + " " + national;
        }
      }
      return rawVal;
    }

    function setFieldError($input, $errorEl, msg) {
      if (msg) {
        $input.addClass("is-invalid").removeClass("is-valid");
        $errorEl.text(msg).addClass("show");
        return false;
      } else {
        $input.removeClass("is-invalid").addClass("is-valid");
        $errorEl.text("").removeClass("show");
        return true;
      }
    }

    function validateName() {
      const val = $name.val().trim();
      if (!val) return setFieldError($name, $("#nameError"), "Please enter your full name.");
      if (val.length < 3) return setFieldError($name, $("#nameError"), "Name must be at least 3 characters.");
      return setFieldError($name, $("#nameError"), "");
    }

    function validateEmail() {
      const val = $email.val().trim();
      if (!val) return setFieldError($email, $("#emailError"), "Please enter your email address.");
      if (!emailRegex.test(val)) return setFieldError($email, $("#emailError"), "Please enter a valid email address.");
      return setFieldError($email, $("#emailError"), "");
    }

    function validatePhone(shouldFormat) {
      const raw = $phone.val().trim();

      // Phone number is optional: empty field passes validation cleanly
      if (!raw) {
        $phone.removeClass("is-invalid is-valid");
        $("#phoneError").text("").removeClass("show");
        return true;
      }

      if (iti) {
        const isValid = iti.isValidNumberPrecise();
        if (!isValid) {
          return setFieldError($phone, $("#phoneError"), getItiValidationMessage());
        }

        // Format valid number neatly inside the input (national format since separateDialCode is true)
        if (shouldFormat) {
          const formattedNational = getFormattedPhone("NATIONAL");
          if (formattedNational && !formattedNational.startsWith("+")) {
            $phone.val(formattedNational);
          }
        }
        return setFieldError($phone, $("#phoneError"), "");
      }

      // Fallback only if library failed to load
      const digitsOnly = raw.replace(/\D/g, "");
      if (digitsOnly.length < 6 || digitsOnly.length > 15) {
        return setFieldError($phone, $("#phoneError"), "Please enter a valid international phone number.");
      }
      return setFieldError($phone, $("#phoneError"), "");
    }

    function validateSubject() {
      const val = $subject.val().trim();
      if (!val) return setFieldError($subject, $("#subjectError"), "Please enter a subject.");
      if (val.length < 4) return setFieldError($subject, $("#subjectError"), "Subject must be at least 4 characters.");
      return setFieldError($subject, $("#subjectError"), "");
    }

    function validateMessage() {
      const val = $message.val().trim();
      if (!val) return setFieldError($message, $("#messageError"), "Please write a short message.");
      if (val.length < 15) return setFieldError($message, $("#messageError"), "Message must be at least 15 characters.");
      return setFieldError($message, $("#messageError"), "");
    }

    // Update hint & re-validate when the selected country changes
    if (phoneEl && iti) {
      updatePhoneHint();
      phoneEl.addEventListener("countrychange", function () {
        updatePhoneHint();
        if ($phone.val().trim()) {
          validatePhone(false);
        } else {
          $phone.removeClass("is-invalid is-valid");
          $("#phoneError").text("").removeClass("show");
        }
      });
    }

    $message.on("input", function () {
      const len = $(this).val().length;
      $charCount.text(len + " / 500");
      if ($message.hasClass("is-invalid") || $message.hasClass("is-valid")) {
        validateMessage();
      }
    });

    $name.on("blur input", validateName);
    $email.on("blur input", validateEmail);
    $phone.on("input", function () {
      validatePhone(false);
    });
    $phone.on("blur", function () {
      validatePhone(true);
    });
    $subject.on("blur input", validateSubject);
    $message.on("blur", validateMessage);

    function resetPhoneField() {
      if (iti) {
        iti.setNumber("");
        iti.setSelectedCountry("in");
        updatePhoneHint();
      } else {
        $phone.val("");
      }
    }

    $contactForm.on("submit", function (e) {
      e.preventDefault();

      const okName = validateName();
      const okEmail = validateEmail();
      const okPhone = validatePhone(true);
      const okSubject = validateSubject();
      const okMessage = validateMessage();

      if (!(okName && okEmail && okPhone && okSubject && okMessage)) {
        $formStatus
          .removeClass("success")
          .addClass("error")
          .html("<strong>Please fix the highlighted fields</strong> before sending your message.");
        showToast("Please fix the errors in the form.");
        return;
      }

      const senderName = escapeHtml($name.val().trim());
      const senderSubject = escapeHtml($subject.val().trim());
      const rawPhone = $phone.val().trim();
      const formattedIntlPhone = rawPhone ? getFormattedPhone("INTERNATIONAL") : "";

      const phoneSummary = formattedIntlPhone
        ? "<br>Phone received: <strong>" + escapeHtml(formattedIntlPhone) + "</strong>"
        : "";

      $formStatus
        .removeClass("error")
        .addClass("success")
        .html(
          "<strong>Form validated successfully (Demo Mode — No Backend)</strong><br>" +
            "Thank you, " +
            senderName +
            ". Your message regarding <em>\"" +
            senderSubject +
            "\"</em> passed all checks." +
            phoneSummary +
            "<br><strong>No email was sent and no data was saved.</strong> To contact me directly, please email " +
            '<a href="mailto:keerthanahs9632@gmail.com" style="color: var(--primary); font-weight: 600;">keerthanahs9632@gmail.com</a>.'
        );

      showToast("Form validated in browser (no email sent — demo mode).");

      $contactForm[0].reset();
      resetPhoneField();
      $contactForm.find(".form-control").removeClass("is-valid is-invalid");
      $contactForm.find(".error-text").removeClass("show").text("");
      $charCount.text("0 / 500");
    });

    $("#resetFormBtn").on("click", function () {
      $contactForm.find(".form-control").removeClass("is-valid is-invalid");
      $contactForm.find(".error-text").removeClass("show").text("");
      $formStatus.removeClass("success error").hide().empty();
      $charCount.text("0 / 500");
      setTimeout(resetPhoneField, 0);
      showToast("Form cleared.");
    });
  }
});
