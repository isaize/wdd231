import { places } from '../data/places.mjs';

// NAVIGATION & FOOTER
const navButton = document.querySelector("#nav-button");
const navigation = document.querySelector("#primary-navigation");

if (navButton && navigation) {
  navButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    navButton.classList.toggle("show", isOpen);
    navButton.setAttribute("aria-expanded", String(isOpen));
    navButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });
}

// Display the current year
const currentYearElement = document.getElementById('current-year');
if (currentYearElement) {
  currentYearElement.textContent = new Date().getFullYear();
}

// Display the last modified date
const lastModifiedElement = document.getElementById('last-modified');
if (lastModifiedElement) {
  lastModifiedElement.textContent = `Last Modified: ${document.lastModified}`;
}

// DIRECTORY & HOMEPAGE SPOTLIGHTS
async function getBusinessData() {
  try {
    const response = await fetch('data/members.json');
    const businessData = await response.json();
    return businessData;
  } catch (error) {
    console.error('Error fetching business data:', error);
  }
}

// Display businesses in grid view
function renderBusinessesGrid(data) {
  const businessContainer = document.getElementById('business-container');
  businessContainer.innerHTML = '';
  businessContainer.className = 'business-grid';

  data.forEach(business => {
    const card = document.createElement('div');
    card.className = 'business-card';
    card.innerHTML = `
      <div class="business-card-header">
        <h3>${business.name}</h3>
        <p class="tagline">${business.tagline}</p>
      </div>
      <div class="business-card-content">
        <img src="${business.image}" alt="${business.name} logo" class="business-card-image">
        <div class="business-card-info">
          <p>Email: ${business.email}</p>
          <p>Phone: ${business.phone}</p>
          <p>URL: <a href="https://${business.url}" target="_blank" rel="noopener">${business.url}</a></p>
        </div>
      </div>
    `;
    businessContainer.appendChild(card);
  });
}

// Render businesses in list view
function renderBusinessesList(data) {
  const businessContainer = document.getElementById('business-container');
  businessContainer.innerHTML = '';
  businessContainer.className = 'business-list';

  data.forEach(business => {
    const card = document.createElement('div');
    card.className = 'business-card';
    card.innerHTML = `
      <div class="business-card-header">
        <h3>${business.name}</h3>
        <p class="tagline">${business.tagline}</p>
      </div>
      <div class="business-card-content">
        <img src="${business.image}" alt="${business.name} logo" class="business-card-image">
        <div class="business-card-info">
          <p>Email: ${business.email}</p>
          <p>Phone: ${business.phone}</p>
          <p>URL: <a href="https://${business.url}" target="_blank" rel="noopener">${business.url}</a></p>
        </div>
      </div>
    `;
    businessContainer.appendChild(card);
  });
}

// Display spotlights on Home page
function displaySpotlights(businessData) {
  const spotlightContainer = document.querySelector("#spotlights");

  if (!spotlightContainer) {
    return;
  }

  // Filter Gold and Silver members
  const eligibleMembers = businessData.filter(member =>
    ["gold", "silver"].includes(
      member.membershipLevel.toLowerCase()
    )
  );

  // Shuffle members randomly
  const shuffledMembers = eligibleMembers.sort(
    () => Math.random() - 0.5
  );

  // Select two or three members
  const numberToShow = Math.min(
    shuffledMembers.length,
    Math.floor(Math.random() * 2) + 2
  );

  const selectedMembers = shuffledMembers.slice(0, numberToShow);

  // Clear the spotlight container
  spotlightContainer.innerHTML = "";

  // Create spotlight cards
  selectedMembers.forEach(member => {
    const card = document.createElement("div");
    card.classList.add("spotlight-card");

    card.innerHTML = `
      <img src="${member.image}" alt="${member.name} logo">
      <h3>${member.name}</h3>
      <p>Phone: ${member.phone}</p>
      <p>Address: ${member.address}</p>
      <p>Website: <a href="https://${member.url}" target="_blank" rel="noopener">${member.url}</a></p>
      <p>Membership: ${member.membershipLevel}</p>
    `;

    spotlightContainer.appendChild(card);
  });
}

// Function to initialize directory and homepage
async function main() {
  const gridButton = document.getElementById('grid-btn');
  const listButton = document.getElementById('list-btn');
  const businessContainer = document.getElementById('business-container');
  const spotlightContainer = document.querySelector('#spotlights');

  // Fetch members.json only if on Directory or Home page
  if (!businessContainer && !spotlightContainer) {
    return;
  }

  try {
    const businessData = await getBusinessData();

    if (!businessData) {
      return;
    }

    // DIRECTORY PAGE
    if (gridButton && listButton && businessContainer) {
      gridButton.addEventListener('click', () => renderBusinessesGrid(businessData));
      listButton.addEventListener('click', () => renderBusinessesList(businessData));
      renderBusinessesGrid(businessData);
    }

    // HOMEPAGE SPOTLIGHTS
    if (spotlightContainer) {
      displaySpotlights(businessData);
    }
  } catch (error) {
    console.error('Error initializing the page:', error);
  }
}

main();

// HOME PAGE WEATHER
const myCity = document.querySelector('#city');
const weatherIconContainer = document.querySelector('#weather-icon-container');
const temperature = document.querySelector('#temperature');
const description = document.querySelector('#description');
const forecastElement = document.querySelector('#forecast');

const myKey = "2e3f2a6b28ea0fbe38e326f07e8fdf07";
const myLat = "-18.975170626022003";
const myLong = "32.66731210779005";

const myUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${myLat}&lon=${myLong}&appid=${myKey}&units=imperial`;
const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${myLat}&lon=${myLong}&appid=${myKey}&units=imperial`;

async function apiFetch() {
  try {
    const response = await fetch(myUrl);
    if (response.ok) {
      const data = await response.json();
      displayResults(data);
    } else {
      throw Error(await response.text());
    }
  } catch (error) {
    console.log("Current weather error:", error);
  }
}

function displayResults(data) {
  myCity.textContent = data.name;
  description.textContent = data.weather[0].description;
  temperature.innerHTML = `${data.main.temp}&deg;F`;

  const iconsrc = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  const weatherIcon = document.createElement('img');
  weatherIcon.src = iconsrc;
  weatherIcon.alt = data.weather[0].description;

  weatherIconContainer.innerHTML = "";
  weatherIconContainer.appendChild(weatherIcon);
}

async function forecastFetch() {
  try {
    const response = await fetch(forecastUrl);
    if (response.ok) {
      const forecastData = await response.json();
      displayForecast(forecastData);
    } else {
      throw Error(await response.text());
    }
  } catch (error) {
    console.log("Forecast error:", error);
  }
}

function displayForecast(forecastData) {
  forecastElement.innerHTML = "";
  const forecastList = forecastData.list;

  const dates = [...new Set(
    forecastList.map(item => item.dt_txt.split(" ")[0])
  )].slice(0, 3);

  dates.forEach(date => {
    const dailyForecast = forecastList
      .filter(item => item.dt_txt.startsWith(date))
      .reduce((closest, item) => {
        const hour = Number(item.dt_txt.split(" ")[1].slice(0, 2));
        if (!closest) return item;

        const closestHour = Number(
          closest.dt_txt.split(" ")[1].slice(0, 2)
        );

        return Math.abs(hour - 12) <
          Math.abs(closestHour - 12) ? item : closest;
      }, null);

    if (dailyForecast) {
      const card = document.createElement('div');
      card.classList.add('forecast-card');

      const day = document.createElement('h3');
      day.textContent = new Date(`${date}T12:00:00`).toLocaleDateString(
        'en-US',
        { weekday: 'long' }
      );

      const icon = document.createElement('img');
      icon.src = `https://openweathermap.org/img/wn/${dailyForecast.weather[0].icon}.png`;
      icon.alt = dailyForecast.weather[0].description;

      const temp = document.createElement('p');
      temp.innerHTML = `${dailyForecast.main.temp}&deg;F`;

      const weather = document.createElement('p');
      weather.textContent = dailyForecast.weather[0].description;

      card.append(day, icon, temp, weather);
      forecastElement.appendChild(card);
    }
  });
}

// Only fetch weather when on the Home page
if (myCity && forecastElement) {
  apiFetch();
  forecastFetch();
}

// JOIN PAGE
const timestampField = document.querySelector('#timestamp');

if (timestampField) {
  timestampField.value = new Date().toLocaleString();

  const infoLinks = document.querySelectorAll('.info-link');
  infoLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const modalId = link.getAttribute('data-modal');
      const modal = document.querySelector(`#${modalId}`);
      modal.showModal();
    });
  });

  const closeButtons = document.querySelectorAll('.close');
  closeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const modal = button.closest('dialog');
      modal.close();
    });
  });
}

// THANK YOU PAGE (Display Form Results)
const resultsBox = document.querySelector('#results');

if (resultsBox) {
  const getString = window.location.search;
  const myInfo = new URLSearchParams(getString);

  resultsBox.innerHTML = `
    <p><strong>Applicant Name:</strong> ${myInfo.get('first')} ${myInfo.get('last')}</p>
    <p><strong>Email:</strong> ${myInfo.get('email')}</p>
    <p><strong>Mobile Phone:</strong> ${myInfo.get('phone')}</p>
    <p><strong>Business/Organization Name:</strong> ${myInfo.get('organization')}</p>
    <p><strong>Application Submitted On:</strong> ${myInfo.get('timestamp')}</p>
  `;
}

// DISCOVER PAGE
const messageBox = document.querySelector('#visitor-message');
const showHere = document.querySelector('#allplaces');

if (messageBox && showHere) {
  const msToDays = 86400000;
  const now = Date.now();
  const lastVisit = Number(localStorage.getItem('mutareLastVisit'));

  if (!lastVisit) {
    messageBox.textContent = "Welcome! Let us know if you have any questions.";
  } else {
    const timeDiff = now - lastVisit;
    if (timeDiff < msToDays) {
      messageBox.textContent = "Back so soon! Awesome!";
    } else {
      const daysBetween = Math.floor(timeDiff / msToDays);
      const dayWord = daysBetween === 1 ? "day" : "days";
      messageBox.textContent = `You last visited ${daysBetween} ${dayWord} ago.`;
    }
  }
  localStorage.setItem('mutareLastVisit', now);

  places.forEach((place) => {
    const card = document.createElement('section');
    card.classList.add('place-card');

    const title = document.createElement('h2');
    title.textContent = place.name;

    const figure = document.createElement('figure');
    const photo = document.createElement('img');
    photo.src = `images/${place.photo_link}`;
    photo.alt = place.name;
    photo.width = 300;
    photo.height = 200;
    photo.loading = 'lazy';
    figure.appendChild(photo);

    const address = document.createElement('address');
    address.textContent = place.address;

    const desc = document.createElement('p');
    desc.textContent = place.description;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'Learn More';
    btn.addEventListener('click', () => {
      alert(`${place.name}\nLocation: ${place.address}\n\n${place.description}`);
    });

    card.append(title, figure, address, desc, btn);
    showHere.appendChild(card);
  });
}