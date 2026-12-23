"use strict";

/* Where messages go. If you change this, also change it in index.html. */
const CONTACT_EMAIL = "info@netrapal.com";

/*
 * Leave empty to use the visitor's own email app (no sign-up needed).
 * If you later choose a form service, paste its URL here. README.md
 * explains the one other line that has to change.
 */
const FORM_ENDPOINT = "";

const form = document.getElementById("contact-form");
const submitButton = form.querySelector("[type=submit]");
const hint = document.getElementById("form-hint");
const result = document.getElementById("form-result");
const fallback = document.getElementById("form-fallback");
const gmailLink = document.getElementById("gmail-link");
const copyButton = document.getElementById("copy-button");
let currentMessage = "";

if (FORM_ENDPOINT) {
  submitButton.textContent = "Send message";
  hint.textContent = "We’ll use your details only to reply to you.";
}

function readForm() {
  const data = Object.fromEntries(new FormData(form));
  for (const key of Object.keys(data)) data[key] = data[key].trim();
  return data;
}

function composeEmail(data) {
  const subject = `${data.topic} from ${data.name}`;
  const lines = [data.message, "", `Name: ${data.name}`, `Email: ${data.email}`];
  if (data.company) lines.push(`Company: ${data.company}`);
  const body = lines.join("\n").replace(/\r?\n/g, "\r\n");
  return { subject, body };
}

/* textContent, never innerHTML, so nothing typed can run as code. */
function showResult(text) {
  result.textContent = text;
}

function showFallback({ subject, body }) {
  const query = `to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  gmailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&${query}`;
  currentMessage = `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body.replace(/\r\n/g, "\n")}`;
  copyButton.textContent = "Copy message";
  fallback.hidden = false;
}

async function sendToEndpoint(data, email) {
  submitButton.disabled = true;
  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`Status ${response.status}`);
    form.reset();
    fallback.hidden = true;
    showResult("Message sent. We’ll reply by email.");
  } catch {
    showResult(`Your message wasn’t sent. Use one of these options, or write to ${CONTACT_EMAIL}.`);
    showFallback(email);
  } finally {
    submitButton.disabled = false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  for (const id of ["name", "message"]) {
    const field = document.getElementById(id);
    field.value = field.value.trim();
  }
  if (!form.reportValidity()) return;

  const data = readForm();
  const email = composeEmail(data);
  if (FORM_ENDPOINT) {
    sendToEndpoint(data, email);
    return;
  }

  showResult("Your email app should now be open with the message ready. It isn’t sent until you press send there. If nothing opened, use one of these:");
  showFallback(email);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(email.subject)}&body=${encodeURIComponent(email.body)}`;
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(currentMessage);
    copyButton.textContent = "Message copied";
  } catch {
    showResult(`Your browser blocked copying. Please write to ${CONTACT_EMAIL}.`);
  }
});
