
(function() {
  const slides = document.querySelectorAll('.projects-slideshow .slide');
  if (!slides.length) return;

  let index = 0;
  const interval = 3000;

  slides.forEach((s, i) => {
    if (i === 0) s.classList.add('active');
    else s.classList.remove('active');
  });

  setInterval(() => {
    slides[index].classList.remove('active');
    index = (index + 1) % slides.length;
    slides[index].classList.add('active');
  }, interval);
})();

// ===== NAV LINKS FUNCTION =====

document.querySelector('.mobile-toggle').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});


// ===== PROJECT FILTER FUNCTION =====
document.addEventListener("DOMContentLoaded", () => {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const grid = document.querySelector(".project-grid");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      grid.classList.add("fade"); // 🔹 fade out entire grid
      const category = btn.dataset.filter;

      setTimeout(() => {
        projects.forEach(project => {
          if (category === "all" || project.dataset.category === category) {
            project.style.display = "block";
          } else {
            project.style.display = "none";
          }
        });
        grid.classList.remove("fade"); // 🔹 fade back in
      }, 200);
    });
  });

  const projects = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remove active from all
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.filter;

      projects.forEach(project => {
        if (category === "all" || project.dataset.category === category) {
          project.classList.remove("hide");
        } else {
          project.classList.add("hide");
        }
      });
    });
  });

  const hash = window.location.hash.substring(1); 
  function applyFilterFromHash() {
    const hash = window.location.hash.substring(1);
    if (hash) {
      const filterBtn = document.querySelector(`.filter-btn[data-filter="${hash}"]`);
      if (filterBtn) {
        filterBtn.click(); 
      }
    }
  }

  applyFilterFromHash();

  window.addEventListener("hashchange", applyFilterFromHash);
});
