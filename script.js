// === SCROLL SPY EFFECT ===
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active-link");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active-link");
    }
  });
});

// === ANIMATED COUNTERS ===
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll('.counter');
  const speed = 50;

  const animateCounter = (counter) => {
    const target = +counter.getAttribute('data-target') || +counter.textContent;
    const count = +counter.innerText;
    const increment = target / speed;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(() => animateCounter(counter), 40);
    } else {
      counter.innerText = target;
      if (counter.innerText.includes('.')) counter.innerText += '★';
    }
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counters = entry.target.querySelectorAll('.counter');
        counters.forEach(counter => {
          const target = counter.textContent.replace('★', '').trim();
          counter.setAttribute('data-target', target);
          counter.innerText = '0';
          animateCounter(counter);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.stats');
  if (statsSection) observer.observe(statsSection);
});

// === ENROLL FORM SUBMIT (Optional) ===
document.querySelector('.enroll-form button')?.addEventListener('click', (e) => {
  const email = document.querySelector('.enroll-form input').value.trim();
  if (email && email.includes('@')) {
    alert(`Thank you! We'll send updates to ${email}`);
    document.querySelector('.enroll-form input').value = '';
  } else {
    alert('Please enter a valid email!');
  }
});s