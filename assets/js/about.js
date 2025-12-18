const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  const revealPoint = 120;

  reveals.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < windowHeight - revealPoint) {
      section.classList.add('active');
    }
  });
}
// Page fade-in
window.addEventListener("load", () => {
    document.body.classList.add("page-loaded");
  });
  
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);
const backBtn = document.querySelector('.back-home');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    backBtn.style.opacity = '0.85';
  } else {
    backBtn.style.opacity = '1';
  }
});
// Fade out on link click
document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", e => {
      if (link.href.includes(window.location.origin)) {
        e.preventDefault();
        document.body.classList.remove("page-loaded");
        setTimeout(() => {
          window.location = link.href;
        }, 500);
      }
    });
  });
// Scroll progress
window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    document.querySelector(".scroll-progress").style.width = progress + "%";
  });
    