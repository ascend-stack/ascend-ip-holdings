const button = document.querySelector(".menu");
const links = document.querySelector(".links");
button.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  button.setAttribute("aria-expanded", String(open));
  button.textContent = open ? "Close" : "Menu";
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    button.setAttribute("aria-expanded", "false");
    button.textContent = "Menu";
  }),
);
const form = document.querySelector("#inquiry-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = "Licensing inquiry — " + data.get("organization");
    const body =
      "Name: " +
      data.get("name") +
      "\nOrganization: " +
      data.get("organization") +
      "\nEmail: " +
      data.get("email") +
      "\n\n" +
      data.get("message");
    window.location.href =
      "mailto:licensing@ascendipholdings.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    document.querySelector(".status").textContent =
      "Your email application will open. Send the draft there to complete your inquiry.";
  });
}

document.querySelectorAll('form[data-ascend-inquiry]').forEach((form) => {
  let sending = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending || !form.reportValidity()) return;
    const submit = form.querySelector('button[type="submit"]');
    const status = form.querySelector('[role="status"]');
    const label = submit.textContent;
    sending = true; submit.disabled = true; submit.textContent = 'Sending…';
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Sending your inquiry…';
    try {
      const response = await fetch(form.action, { method:'POST', body:new FormData(form), headers:{ Accept:'application/json' } });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      status.textContent = 'Thank you. Your inquiry has been received by ASCEND.';
    } catch {
      status.textContent = 'We could not confirm delivery. Your message remains in the form. Please try again or email ' + form.dataset.fallbackEmail + '.';
    } finally {
      sending = false; submit.disabled = false; submit.textContent = label;
      form.removeAttribute('aria-busy');
    }
  });
});
