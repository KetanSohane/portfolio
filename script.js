document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => document.body.classList.add("loaded"), 100);

  const links = document.querySelectorAll("a");

  links.forEach(link => {
    const href = link.getAttribute("href");

    if (href && !href.startsWith("http") && !href.startsWith("#") && !href.startsWith("mailto:")) {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        document.body.classList.add("fade-out");
        setTimeout(() => {
          window.location.href = href;
        }, 400);
      });
    }
  });
});
