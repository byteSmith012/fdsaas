// Header hide on scroll

if (window.innerWidth >= 778) {
  let lastScroll = 0;
  const header = document.querySelector(".header");
  const threshold = 5;

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
      header.classList.remove("hide");
      lastScroll = 0;
      return;
    }

    if (Math.abs(currentScroll - lastScroll) < threshold) return;

    if (currentScroll > lastScroll) {
      header.classList.add("hide");
    } else {
      header.classList.remove("hide");
    }

    lastScroll = currentScroll;
  });
}

// Accordion

const textSectionAccordionBtn = document.getElementById("text-section__accordion-btn");
const textSectionAccordionContent = document.getElementById("text-section__accordion-content");

textSectionAccordionBtn.addEventListener("click", () => {
  textSectionAccordionContent.classList.toggle("show");
  if (textSectionAccordionContent.classList.contains("show")) {
    textSectionAccordionBtn.textContent = "Hide";
  } else {
    textSectionAccordionBtn.textContent = "Show more";
  }
});

// Modal

document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("overlay");
  const modals = document.querySelectorAll(".modal");

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-modal]");

    if (btn) {
      const modalId = btn.dataset.modal;
      const modal = document.getElementById(modalId);

      if (modal) {
        overlay.classList.add("active");
        modal.classList.add("active");
      }
    }
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest(".close-btn")) {
      closeAllModals();
    }
  });

  overlay.addEventListener("click", closeAllModals);

  function closeAllModals() {
    overlay.classList.remove("active");
    modals.forEach((m) => m.classList.remove("active"));
  }
});

// Galery

document.addEventListener("DOMContentLoaded", () => {
  Fancybox.bind('[data-fancybox="gallery"]', {
    Toolbar: false,
    closeButton: "top",
  });
});

// Mobile Burger Menu

const burgerBtn = document.querySelector(".header__burger-btn");
const burgerCloseBtn = document.querySelector(".header__mobile-nav-close");
const mobileBurgerMenu = document.querySelector(".header__mobile-nav");
const mobileMenuItems = document.querySelectorAll(".header__mobile-nav-list-item");

mobileMenuItems.forEach((item) => {
  item.addEventListener("click", () => {
    mobileBurgerMenu.classList.remove("active");
  });
});

burgerBtn.addEventListener("click", () => {
  mobileBurgerMenu.classList.add("active");
});

burgerCloseBtn.addEventListener("click", () => {
  mobileBurgerMenu.classList.remove("active");
});

const form = document.querySelector(".modal__form");
const nameInput = form.querySelector("input[name='name']");
const phoneInput = form.querySelector("input[name='telephone']");

phoneInput.addEventListener("input", (e) => {
  let x = e.target.value.replace(/\D/g, "").match(/(\d{0,3})(\d{0,3})(\d{0,4})/);
  e.target.value = !x[2] ? x[1] : `(${x[1]}) ${x[2]}` + (x[3] ? `-${x[3]}` : "");
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let errors = 0;

  if (nameInput.value.trim().length < 2) {
    errors++;
    nameInput.classList.add("error");
  } else {
    nameInput.classList.remove("error");
  }

  const cleaned = phoneInput.value.replace(/\D/g, "");
  if (cleaned.length < 10) {
    errors++;
    phoneInput.classList.add("error");
  } else {
    phoneInput.classList.remove("error");
  }

  if (errors === 0) {
    form.submit();
  }
});

function reviewExpandButtons() {
  const expandContainers = document.querySelectorAll(".reviews__item-text-container");

  expandContainers.forEach((container) => {
    const text = container.querySelector(".reviews__item-text");
    const btn = container.querySelector(".reviews__item-expand-btn");

    if (text.scrollHeight > text.clientHeight) {
      btn.style.display = "block";
    } else {
      btn.style.display = "none";
    }

    btn.replaceWith(btn.cloneNode(true));
    const newBtn = container.querySelector(".reviews__item-expand-btn");

    newBtn.addEventListener("click", () => {
      text.classList.toggle("expanded");
      newBtn.textContent = text.classList.contains("expanded") ? "Collapse" : "Expand";
    });
  });
}

// Пагінація і рендеринг відгуків

async function getReviews() {
  const response = await fetch("reviews.json");
  const reviews = await response.json();
  return reviews;
}

let currentPage = 1;
const reviewsForPage = 9;

getReviews().then((reviews) => {
  renderReviews(reviews, currentPage);
});

function renderReviews(reviews, currentPage) {
  const start = (currentPage - 1) * reviewsForPage;
  const end = start + reviewsForPage;
  const reviewsForRender = reviews.slice(start, end);

  const reviewsList = document.querySelector(".reviews__list");
  reviewsList.innerHTML = "";

  reviewsForRender.forEach((review) => {
    const li = document.createElement("li");
    li.classList.add("reviews__item");
    li.innerHTML = `
      <div class="reviews__item-top">
        <img src="${review.avatar}" class="reviews__item-photo">
        <div class="reviews__item-top-info">
          <h4 class="reviews__item-name"><span>${review.name}</span><a href="${review.url}" target="_blank" rel="noopener noreferrer">See review</a> </h4>
          <span class="reviews__item-date">${review.date}</span>
        </div>
      </div>
      <div class="reviews__item-stars">
        <svg width="56" height="56"><use href="#review-star"></use></svg>
        <svg width="56" height="56"><use href="#review-star"></use></svg>
        <svg width="56" height="56"><use href="#review-star"></use></svg>
        <svg width="56" height="56"><use href="#review-star"></use></svg>
        <svg width="56" height="56"><use href="#review-star"></use></svg>
      </div>
      <div class="reviews__item-text-container">
        <p class="reviews__item-text">${review.text}</p>
        <button class="reviews__item-expand-btn">Expand</button>
      </div>
    `;
    reviewsList.appendChild(li);
  });

  const pagination = document.querySelector(".reviews__list-pagination");
  pagination.innerHTML = "";
  const pagesCount = Math.ceil(reviews.length / reviewsForPage);

  if (currentPage > 2) {
    const firstBtn = document.createElement("button");
    firstBtn.textContent = "...";
    firstBtn.classList.add("reviews__list-pagination-btn-none");
    firstBtn.addEventListener("click", () => renderReviews(reviews, 1));
    const firstPageBtn = document.createElement("button");
    firstPageBtn.textContent = "1";
    firstPageBtn.classList.add("reviews__list-pagination-btn-l");
    firstPageBtn.addEventListener("click", () => renderReviews(reviews, 1));
    pagination.appendChild(firstPageBtn);
    pagination.appendChild(firstBtn);
  }

  const pages = [];
  if (currentPage > 1) pages.push(currentPage - 1);
  pages.push(currentPage);
  if (currentPage < pagesCount) pages.push(currentPage + 1);

  pages.forEach((pageNum) => {
    const btn = document.createElement("button");
    btn.textContent = pageNum;
    btn.classList.add("reviews__list-pagination-btn");
    if (pageNum === currentPage) btn.classList.add("active");
    btn.addEventListener("click", () => renderReviews(reviews, pageNum));
    pagination.appendChild(btn);
  });

  if (currentPage < pagesCount - 1) {
    const lastBtn = document.createElement("button");
    lastBtn.textContent = "...";
    lastBtn.classList.add("reviews__list-pagination-btn-none");
    lastBtn.addEventListener("click", () => renderReviews(reviews, pagesCount));
    pagination.appendChild(lastBtn);
    const lastPageBtn = document.createElement("button");
    lastPageBtn.textContent = pagesCount;
    lastPageBtn.classList.add("reviews__list-pagination-btn-l");
    lastPageBtn.addEventListener("click", () => renderReviews(reviews, pagesCount));
    pagination.appendChild(lastBtn);
    pagination.appendChild(lastPageBtn);
  }

  reviewExpandButtons();
}
