 const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault(); // stop default for a moment

      // remove active class from all
      navLinks.forEach(nav => nav.classList.remove('active'));

      // add active to clicked link
      this.classList.add('active');

      // open the page
      const targetPage = this.getAttribute('href');
      window.location.href = targetPage;
    });
  });