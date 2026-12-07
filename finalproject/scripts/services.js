import { initializeSiteShell } from "./main.js";

initializeSiteShell();

const catalogGrid = document.querySelector("#services-catalog-grid");
const filterButtons = document.querySelectorAll(".filter-chip");
const savedCountBadge = document.querySelector("#saved-shortlist-count");
const detailDialog = document.querySelector("#service-detail-modal");
const dialogContent = document.querySelector("#modal-detail-content");
const closeDialogButton = document.querySelector("#close-modal-button");

const FILTER_STORAGE_KEY = "isaitech_category_filter";
const SAVED_STORAGE_KEY = "isaitech_shortlisted_services";

let allServices = [];
let savedServiceIds = JSON.parse(localStorage.getItem(SAVED_STORAGE_KEY)) || [];

function updateSavedCount() {
    if (savedCountBadge) {
        savedCountBadge.textContent = `Shortlisted: ${savedServiceIds.length}`;
    }
}

function toggleSavedService(serviceId) {
    if (savedServiceIds.includes(serviceId)) {
        savedServiceIds = savedServiceIds.filter((id) => id !== serviceId);
    } else {
        savedServiceIds.push(serviceId);
    }
    localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedServiceIds));
    updateSavedCount();
}

function showServiceDetails(service) {
    if (!detailDialog || !dialogContent) return;

    dialogContent.innerHTML = `
    <span class="category-badge">${service.category}</span>
    <h2 id="modal-service-title">${service.title}</h2>
    <p>${service.summary}</p>
    <div class="service-meta">
      <span>Starting Price: ${service.price}</span>
      <span>Estimated Time: ${service.timeline}</span>
    </div>
    <p><strong>What Is Included:</strong> ${service.deliverables}</p>
    <p><strong>Best For:</strong> ${service.idealFor}</p>
    <a class="button-primary" href="about.html#quote-section">Request This Service</a>
  `;

    detailDialog.showModal();
}

function displayServices(serviceList) {
    if (!catalogGrid) return;

    catalogGrid.innerHTML = serviceList
        .map((service) => {
            const isSaved = savedServiceIds.includes(service.id);
            return `
        <article class="info-card">
          <div>
            <span class="category-badge">${service.category}</span>
            <h3>${service.title}</h3>
            <p>${service.summary}</p>
            <p><strong>Best For:</strong> ${service.idealFor}</p>
          </div>
          <div>
            <div class="service-meta">
              <span>${service.price}</span>
              <span>${service.timeline}</span>
            </div>
            <div class="hero-actions">
              <button type="button" class="button-primary details-button" data-id="${service.id}">
                View Details
              </button>
              <button type="button" class="button-secondary save-button" data-id="${service.id}" aria-pressed="${isSaved}">
                ${isSaved ? "★ Saved" : "☆ Save"}
              </button>
            </div>
          </div>
        </article>
      `;
        })
        .join("");

    catalogGrid.querySelectorAll(".details-button").forEach((button) => {
        button.addEventListener("click", () => {
            const chosen = allServices.find((item) => item.id === button.dataset.id);
            if (chosen) showServiceDetails(chosen);
        });
    });

    catalogGrid.querySelectorAll(".save-button").forEach((button) => {
        button.addEventListener("click", () => {
            toggleSavedService(button.dataset.id);
            const currentCategory = localStorage.getItem(FILTER_STORAGE_KEY) || "All";
            filterServices(currentCategory);
        });
    });
}

function filterServices(category) {
    localStorage.setItem(FILTER_STORAGE_KEY, category);

    filterButtons.forEach((btn) => {
        const isSelected = btn.dataset.category === category;
        btn.classList.toggle("active-filter", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
    });

    const filteredList =
        category === "All"
            ? allServices
            : allServices.filter((service) => service.category === category);

    displayServices(filteredList);
}

async function getServicesData() {
    try {
        const response = await fetch("data/services.json");
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        allServices = await response.json();

        const savedCategory = localStorage.getItem(FILTER_STORAGE_KEY) || "All";
        updateSavedCount();
        filterServices(savedCategory);
    } catch (error) {
        if (catalogGrid) {
            catalogGrid.innerHTML = `<p>Unable to load services catalog. Please refresh the page.</p>`;
        }
        console.error("Error fetching services.json:", error);
    }
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterServices(button.dataset.category);
    });
});

if (closeDialogButton && detailDialog) {
    closeDialogButton.addEventListener("click", () => detailDialog.close());
    detailDialog.addEventListener("click", (event) => {
        if (event.target === detailDialog) {
            detailDialog.close();
        }
    });
}

getServicesData();