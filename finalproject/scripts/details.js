import { initializeSiteShell } from "./main.js";

initializeSiteShell();

const summaryBox = document.querySelector("#submission-summary-box");

function showFormSubmission() {
  if (!summaryBox) return;

  const queryParams = new URLSearchParams(window.location.search);

  if (!queryParams.has("clientName")) {
    summaryBox.innerHTML = `
      <p>No project request was submitted yet. Please fill out the form on the About &amp; Contact page.</p>
      <a class="button-primary" href="about.html#quote-section">Go to Quote Form</a>
    `;
    return;
  }

  const clientName = queryParams.get("clientName") || "Not provided";
  const clientEmail = queryParams.get("clientEmail") || "Not provided";
  const clientPhone = queryParams.get("clientPhone") || "Not provided";
  const serviceCategory = queryParams.get("serviceCategory") || "General";
  const budgetRange = queryParams.get("budgetRange") || "Flexible";
  const projectDetails = queryParams.get("projectDetails") || "None provided";

  summaryBox.innerHTML = `
    <span class="category-badge">Inquiry Received</span>
    <h2>Thank you, ${clientName}!</h2>
    <p>Your project request has been received. Here is a summary of what you submitted:</p>
    <ul>
      <li><strong>Full Name:</strong> ${clientName}</li>
      <li><strong>Email Address:</strong> ${clientEmail}</li>
      <li><strong>Phone / WhatsApp:</strong> ${clientPhone}</li>
      <li><strong>Service Category:</strong> ${serviceCategory}</li>
      <li><strong>Estimated Budget:</strong> ${budgetRange}</li>
      <li><strong>Project Details:</strong> ${projectDetails}</li>
    </ul>
    <a class="button-primary" href="index.html">Back to Home</a>
  `;
}

showFormSubmission();