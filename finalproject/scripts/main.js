let menuReady = false;

export function initializeSiteShell() {
    const menuButton = document.querySelector("#menu-toggle");
    const primaryNav = document.querySelector("#primary-navigation");

    if (menuButton && primaryNav && !menuReady) {
        menuReady = true;
        menuButton.addEventListener("click", () => {
            const isOpen = primaryNav.classList.toggle("nav-open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.textContent = isOpen ? "✕" : "☰";
        });
    }

    const yearSpan = document.querySelector("#current-year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    const modifiedSpan = document.querySelector("#last-modified");
    if (modifiedSpan) {
        modifiedSpan.textContent = document.lastModified;
    }
}

async function loadHomeHighlights() {
    const featuredGrid = document.querySelector("#featured-services-grid");
    if (!featuredGrid) return;

    try {
        const response = await fetch("data/services.json");
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const services = await response.json();
        const featured = services.slice(0, 3);

        featuredGrid.innerHTML = featured
            .map(
                (service) => `
        <article class="info-card">
          <div>
            <span class="category-badge">${service.category}</span>
            <h3>${service.title}</h3>
            <p>${service.summary}</p>
          </div>
          <div>
            <div class="service-meta">
              <span>From ${service.price}</span>
              <span>${service.timeline}</span>
            </div>
            <a class="button-secondary" href="services.html">View All Services</a>
          </div>
        </article>
      `
            )
            .join("");
    } catch (error) {
        featuredGrid.innerHTML = `<p>Unable to load featured services right now. Please visit the Services page.</p>`;
        console.error("Error loading featured services:", error);
    }
}

initializeSiteShell();
loadHomeHighlights();