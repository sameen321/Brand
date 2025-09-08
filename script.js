
document.addEventListener("DOMContentLoaded", function () {
  const currentUrl = window.location.pathname;
  const links = document.querySelectorAll(".page-number");

  links.forEach(link => {
    if (link.getAttribute("href") && currentUrl.includes(link.getAttribute("href"))) {
      link.classList.add("active");
    }
  });
});

