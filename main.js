// Add a shadow to the navbar once the user scrolls down
window.addEventListener('scroll', function () {
  const nav = document.querySelector('.navbar');
  if (window.scrollY > 40) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// Collapse the mobile nav automatically after a link is clicked
document.querySelectorAll('.navbar-nav .nav-link').forEach(function (link) {
  link.addEventListener('click', function () {
    const nav = document.getElementById('mainNav');
    const bsCollapse = bootstrap.Collapse.getInstance(nav);
    if (bsCollapse && nav.classList.contains('show')) {
      bsCollapse.hide();
    }
  });
});

// Basic contact form validation feedback (Bootstrap's native validation styles)
(function () {
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach(function (form) {
    form.addEventListener('submit', function (event) {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      } else {
        event.preventDefault();
        form.reset();
        form.classList.remove('was-validated');
        const alertBox = document.getElementById('formSuccess');
        if (alertBox) {
          alertBox.classList.remove('d-none');
          setTimeout(() => alertBox.classList.add('d-none'), 4000);
        }
        return;
      }
      form.classList.add('was-validated');
    }, false);
  });
})();
