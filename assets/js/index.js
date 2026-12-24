var sections = document.querySelectorAll("section[id]");
var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

function updateActiveLink() {
  var currentId = "";

  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 100) {
      currentId = section.id;
    }
  });

  navLinks.forEach(function (link) {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + currentId) {
      link.classList.add("active");
    }
  });
}

var themeButton = document.getElementById("theme-toggle-button");

if (localStorage.getItem("theme") === "light") {
  document.documentElement.classList.remove("dark");
}

themeButton.addEventListener("click", function () {
  var isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");

function filterItems(filter) {
  portfolioItems.forEach(function (item) {
    item.style.opacity = "0";
    item.style.transform = "scale(0.8)";
  });

  setTimeout(function () {
    portfolioItems.forEach(function (item) {
      if (filter === "all" || item.getAttribute("data-category") === filter) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });

    setTimeout(function () {
      portfolioItems.forEach(function (item) {
        item.style.opacity = "1";
        item.style.transform = "scale(1)";
      });
    }, 50);
  }, 300);
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white");
      btn.classList.add("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700");
      btn.setAttribute("aria-pressed", "false");
    });

    button.classList.remove("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700");
    button.classList.add("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white");
    button.setAttribute("aria-pressed", "true");

    filterItems(button.getAttribute("data-filter"));
  });
});

var carousel = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var nextButton = document.getElementById("next-testimonial");
var prevButton = document.getElementById("prev-testimonial");
var indicators = document.querySelectorAll(".carousel-indicator");
var currentIndex = 0;

function getVisibleCards() {
  if (window.innerWidth < 640) {
    return 1;
  }
  if (window.innerWidth < 1024) {
    return 2;
  }
  return 3;
}

function getMaxIndex() {
  return cards.length - getVisibleCards();
}

function updateCarousel() {
  if (currentIndex > getMaxIndex()) {
    currentIndex = getMaxIndex();
  }

  var move = currentIndex * (100 / getVisibleCards());
  carousel.style.transform = "translateX(" + move + "%)";

  indicators.forEach(function (dot, index) {
    if (index === currentIndex) {
      dot.classList.add("bg-accent", "scale-125");
      dot.classList.remove("bg-slate-400", "dark:bg-slate-600");
      dot.setAttribute("aria-selected", "true");
    } else {
      dot.classList.remove("bg-accent", "scale-125");
      dot.classList.add("bg-slate-400", "dark:bg-slate-600");
      dot.setAttribute("aria-selected", "false");
    }
  });
}

nextButton.addEventListener("click", function () {
  if (currentIndex < getMaxIndex()) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }
  updateCarousel();
});

prevButton.addEventListener("click", function () {
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = getMaxIndex();
  }
  updateCarousel();
});

indicators.forEach(function (dot, index) {
  dot.addEventListener("click", function () {
    currentIndex = index;
    updateCarousel();
  });
});

window.addEventListener("resize", updateCarousel);

var sidebar = document.getElementById("settings-sidebar");
var settingsToggle = document.getElementById("settings-toggle");
var closeSettings = document.getElementById("close-settings");
var resetSettings = document.getElementById("reset-settings");
var fontButtons = document.querySelectorAll(".font-option");
var colorsGrid = document.getElementById("theme-colors-grid");

var themes = [
  { name: "Purple Blue", primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
  { name: "Pink Orange", primary: "#ec4899", secondary: "#f97316", accent: "#fb923c" },
  { name: "Green Emerald", primary: "#10b981", secondary: "#059669", accent: "#34d399" },
  { name: "Blue Cyan", primary: "#3b82f6", secondary: "#06b6d4", accent: "#22d3ee" },
  { name: "Red Rose", primary: "#ef4444", secondary: "#f43f5e", accent: "#fb7185" },
  { name: "Amber Orange", primary: "#f59e0b", secondary: "#ea580c", accent: "#fbbf24" }
];

function openSidebar() {
  sidebar.classList.remove("translate-x-full");
  sidebar.setAttribute("aria-hidden", "false");
  settingsToggle.style.right = "20rem";
}

function closeSidebar() {
  sidebar.classList.add("translate-x-full");
  sidebar.setAttribute("aria-hidden", "true");
  settingsToggle.style.right = "0";
}

settingsToggle.addEventListener("click", function () {
  if (sidebar.classList.contains("translate-x-full")) {
    openSidebar();
  } else {
    closeSidebar();
  }
});

closeSettings.addEventListener("click", closeSidebar);

document.addEventListener("click", function (event) {
  if (!sidebar.contains(event.target) && !settingsToggle.contains(event.target)) {
    closeSidebar();
  }
});

function setFont(font) {
  document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  document.body.classList.add("font-" + font);

  fontButtons.forEach(function (button) {
    if (button.getAttribute("data-font") === font) {
      button.classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
      button.classList.remove("border-slate-200", "dark:border-slate-700");
      button.setAttribute("aria-checked", "true");
    } else {
      button.classList.remove("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
      button.classList.add("border-slate-200", "dark:border-slate-700");
      button.setAttribute("aria-checked", "false");
    }
  });
}

fontButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    var font = button.getAttribute("data-font");
    setFont(font);
    localStorage.setItem("selectedFont", font);
  });
});

function setColors(theme) {
  document.documentElement.style.setProperty("--color-primary", theme.primary);
  document.documentElement.style.setProperty("--color-secondary", theme.secondary);
  document.documentElement.style.setProperty("--color-accent", theme.accent);
}

function selectColorButton(selected) {
  var colorButtons = colorsGrid.querySelectorAll("button");

  colorButtons.forEach(function (button) {
    button.classList.remove("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900");
  });

  selected.classList.add("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900");
}

themes.forEach(function (theme, index) {
  var button = document.createElement("button");
  button.type = "button";
  button.title = theme.name;
  button.className = "w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm";
  button.style.background = "linear-gradient(135deg, " + theme.primary + ", " + theme.secondary + ")";

  button.addEventListener("click", function () {
    setColors(theme);
    selectColorButton(button);
    localStorage.setItem("selectedTheme", index);
  });

  colorsGrid.appendChild(button);
});

setFont(localStorage.getItem("selectedFont") || "tajawal");

var savedTheme = localStorage.getItem("selectedTheme");

if (savedTheme !== null) {
  setColors(themes[savedTheme]);
  selectColorButton(colorsGrid.querySelectorAll("button")[savedTheme]);
}

resetSettings.addEventListener("click", function () {
  setFont("tajawal");
  setColors(themes[0]);
  selectColorButton(colorsGrid.querySelector("button"));
  localStorage.removeItem("selectedFont");
  localStorage.removeItem("selectedTheme");
  closeSidebar();
});

var scrollTopButton = document.getElementById("scroll-to-top");

function toggleScrollTopButton() {
  if (window.scrollY > 300) {
    scrollTopButton.classList.remove("opacity-0", "invisible");
    scrollTopButton.classList.add("opacity-100", "visible");
  } else {
    scrollTopButton.classList.remove("opacity-100", "visible");
    scrollTopButton.classList.add("opacity-0", "invisible");
  }
}

scrollTopButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", function () {
  updateActiveLink();
  toggleScrollTopButton();
});

updateActiveLink();
toggleScrollTopButton();
updateCarousel();

var menu = document.querySelector(".nav-links");
var menuButton = document.createElement("button");
menuButton.type = "button";
menuButton.className = "mobile-menu-btn lg:hidden text-slate-900 dark:text-white text-2xl focus:outline-none";
menuButton.setAttribute("aria-label", "فتح القائمة");
menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
document.querySelector("#header .container").appendChild(menuButton);

function setMenuIcon() {
  if (menu.classList.contains("active")) {
    menuButton.innerHTML = '<i class="fa-solid fa-times"></i>';
    menuButton.setAttribute("aria-label", "إغلاق القائمة");
  } else {
    menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
    menuButton.setAttribute("aria-label", "فتح القائمة");
  }
}

menuButton.addEventListener("click", function () {
  menu.classList.toggle("active");
  setMenuIcon();
});

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("active");
    setMenuIcon();
  });
});

var selects = document.querySelectorAll(".custom-select");

function closeSelect(select) {
  select.nextElementSibling.classList.add("hidden");
  select.querySelector(".fa-chevron-down").style.transform = "rotate(0deg)";
  select.setAttribute("aria-expanded", "false");
}

selects.forEach(function (select) {
  var list = select.nextElementSibling;
  var text = select.querySelector(".selected-text");
  var options = list.querySelectorAll(".custom-option");
  text.setAttribute("data-placeholder", text.textContent.trim());

  select.addEventListener("click", function (event) {
    event.stopPropagation();
    var isClosed = list.classList.contains("hidden");
    selects.forEach(closeSelect);

    if (isClosed) {
      list.classList.remove("hidden");
      select.querySelector(".fa-chevron-down").style.transform = "rotate(180deg)";
      select.setAttribute("aria-expanded", "true");
    }
  });

  options.forEach(function (option) {
    option.addEventListener("click", function (event) {
      event.stopPropagation();
      text.textContent = option.getAttribute("data-value");
      text.classList.remove("text-slate-500", "dark:text-slate-400");
      text.classList.add("text-slate-800", "dark:text-white");
      select.classList.remove("border-red-500");

      var error = select.parentElement.querySelector(".error-message");
      if (error) {
        error.remove();
      }
      closeSelect(select);
    });
  });
});

document.addEventListener("click", function () {
  selects.forEach(closeSelect);
});

var form = document.querySelector("#contact form");
var nameInput = document.getElementById("full-name");
var emailInput = document.getElementById("email");
var phoneInput = document.getElementById("phone");
var detailsInput = document.getElementById("project-details");
var projectSelect = document.querySelector('.custom-select[data-name="project-type"]');
form.noValidate = true;

function showError(element, message) {
  var error = document.createElement("p");
  error.className = "error-message text-red-400 text-sm mt-1";
  error.textContent = message;
  element.classList.add("border-red-500");
  element.parentElement.appendChild(error);
}

function clearError(element) {
  element.classList.remove("border-red-500");
  var error = element.parentElement.querySelector(".error-message");
  if (error) {
    error.remove();
  }
}

function validateForm() {
  var isValid = true;
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var phonePattern = /^\+?[0-9]{10,13}$/;
  var phone = phoneInput.value.replace(/\s/g, "");

  [nameInput, emailInput, phoneInput, detailsInput, projectSelect].forEach(clearError);

  if (nameInput.value.trim() === "") {
    showError(nameInput, "يرجى إدخال الاسم الكامل");
    isValid = false;
  }
  if (!emailPattern.test(emailInput.value.trim())) {
    showError(emailInput, "يرجى إدخال بريد إلكتروني صحيح");
    isValid = false;
  }
  if (phone !== "" && !phonePattern.test(phone)) {
    showError(phoneInput, "يرجى إدخال رقم هاتف صحيح");
    isValid = false;
  }
  var projectText = projectSelect.querySelector(".selected-text");
  if (projectText.textContent.trim() === projectText.getAttribute("data-placeholder")) {
    showError(projectSelect, "يرجى اختيار نوع المشروع");
    isValid = false;
  }
  if (detailsInput.value.trim().length < 10) {
    showError(detailsInput, "يرجى إدخال تفاصيل المشروع (10 حروف على الأقل)");
    isValid = false;
  }
  return isValid;
}

function showSuccess() {
  var popup = document.createElement("div");
  popup.className = "fixed inset-0 flex items-center justify-center z-50 bg-slate-950/80 backdrop-blur-sm";
  popup.innerHTML =
    '<div class="bg-slate-800 rounded-2xl p-8 max-w-md mx-4 text-center text-white border border-slate-700 shadow-2xl">' +
    '<div class="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">' +
    '<i class="fa-solid fa-check text-4xl text-white"></i>' +
    "</div>" +
    '<h3 class="text-2xl font-bold mb-3">تم إرسال رسالتك بنجاح!</h3>' +
    '<p class="text-slate-400 mb-6">شكراً لتواصلك. سأرد عليك في أقرب وقت ممكن.</p>' +
    '<button type="button" class="bg-gradient-to-r from-primary to-secondary px-8 py-3 rounded-xl font-bold">حسناً</button>' +
    "</div>";
  document.body.appendChild(popup);

  popup.querySelector("button").addEventListener("click", function () {
    popup.remove();
  });
}

[nameInput, emailInput, phoneInput, detailsInput].forEach(function (input) {
  input.addEventListener("input", function () {
    clearError(input);
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (validateForm()) {
    showSuccess();
    form.reset();
    selects.forEach(function (select) {
      var text = select.querySelector(".selected-text");
      text.textContent = text.getAttribute("data-placeholder");
      text.classList.remove("text-slate-800", "dark:text-white");
      text.classList.add("text-slate-500", "dark:text-slate-400");
    });
  }
});
