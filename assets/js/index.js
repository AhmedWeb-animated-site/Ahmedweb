// Counters
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
  const update = () => {
    const target = +counter.dataset.target;
    const current = +counter.innerText;
    const increment = target / 100;
    if (current < target) {
      counter.innerText = Math.ceil(current + increment);
      setTimeout(update, 20);
    }
  };
  update();
});
// Floating Animation for Feature Cards
const mockup = document.querySelector('.ui-mockup');

document.addEventListener('mousemove', e => {
  const x = (window.innerWidth / 2 - e.pageX) / 30;
  const y = (window.innerHeight / 2 - e.pageY) / 30;
  mockup.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});
