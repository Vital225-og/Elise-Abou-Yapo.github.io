// Bouton retour en haut
const btn = document.getElementById("btnTop");
window.onscroll = () => {
  if (document.documentElement.scrollTop > 100) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};
function topFunction() {
  window.scrollTo({top: 0, behavior: "smooth"});
}

// Dark mode
const toggle = document.getElementById("darkModeToggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});


// year automatic
document.getElementById('year').textContent = new Date().getFullYear();


// Menu responsive
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
// ...existing code...

// Menu hamburger : ouverture/fermeture
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});