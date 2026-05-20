document.addEventListener("DOMContentLoaded", function () {

  // NAVBAR
  fetch("../components/navbar.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("navbar-component").innerHTML = data;
    });

  // FOOTER
  fetch("../components/footer.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("footer-component").innerHTML = data;
    });

});