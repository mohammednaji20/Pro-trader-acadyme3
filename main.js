// Scroll Animation
const observers = document.querySelectorAll(".animate-fade, .animate-slide");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.2 });
observers.forEach(el => observer.observe(el));

// Navbar background on scroll
window.addEventListener('scroll', () => {
  document.querySelector('.navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// Contact form (تجريبي)
document.querySelector(".contact-form").addEventListener("submit", e => {
  e.preventDefault();
  alert("تم إرسال رسالتك بنجاح ✅");
});