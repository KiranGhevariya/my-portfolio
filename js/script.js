document.querySelectorAll("form").forEach(form => {
  form.addEventListener("submit", e => {
    e.preventDefault();
    alert("Thank you for your submission!");
    form.reset();
  });
});

// script.js
document.addEventListener("DOMContentLoaded", () => {
  // Load hero section by default
  loadSection("home.html");

  // Optional: Load other sections when nav clicked
  document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        const section = href.slice(1);
        if (section === "hero") {
          loadSection("home.html");
        } else {
          loadSection(`${section}.html`);
        }
      }
    });
  });
});

function loadSection(url) {
  fetch(url)
    .then(res => res.text())
    .then(data => {
      document.getElementById("main-content").innerHTML = data;
    })
    .catch(err => {
      document.getElementById("main-content").innerHTML = `<p class="text-danger">Error loading ${url}</p>`;
      console.error(err);
    });
}
