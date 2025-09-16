document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    const links = document.querySelectorAll('.menu a');

    // 1) Add active class based on current page
    const currentPage = window.location.pathname.split("/").pop();
    links.forEach(link => {
        const hrefPage = link.getAttribute('href').split('/').pop();
        if(hrefPage === currentPage){
            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        }
    });

    // 2) Shrink navbar on scroll
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
});

// Menu toggle
document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.getElementById("menuToggle");
    const menu = document.querySelector(".menu");
    toggleBtn.addEventListener("click", () => {
        menu.classList.toggle("show");
    });
});

//   slider tack

(function () {
    const track = document.querySelector('.slider-track');
    const cards = Array.from(track.children);
    const prevBtn = document.querySelector('.slider-nav.prev');
    const nextBtn = document.querySelector('.slider-nav.next');
    const gap = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--gap')) || 20;
    let index = 0;

    function getItemsPerView() {
        const w = window.innerWidth;
        if (w >= 1024) return 3;
        if (w >= 768) return 2;
        return 1;
    }

    let itemsPerView = getItemsPerView();

    function setSizes() {
        itemsPerView = getItemsPerView();
        const viewportWidth = document.querySelector('.slider-viewport').clientWidth;
        const totalGap = gap * (itemsPerView - 1);
        const cardWidth = (viewportWidth - totalGap) / itemsPerView;
        cards.forEach(card => card.style.width = cardWidth + 'px');
        update();
    }

    function update() {
        const cardWidth = cards[0].offsetWidth;
        track.style.transform = `translateX(-${index * (cardWidth + gap)}px)`;
        prevBtn.disabled = index <= 0;
        nextBtn.disabled = index >= cards.length - itemsPerView;
    }

    prevBtn.addEventListener('click', () => { index = Math.max(0, index - 1); update(); });
    nextBtn.addEventListener('click', () => { index = Math.min(cards.length - itemsPerView, index + 1); update(); });

    window.addEventListener('resize', setSizes);
    setSizes();
})();

// extra-text readmore service
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.read-more-btn');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const extraText = button.previousElementSibling; // the <p> extra-text
            if (extraText.style.display === 'none' || extraText.style.display === '') {
                extraText.style.display = 'block';
                button.innerText = 'READ LESS';
            } else {
                extraText.style.display = 'none';
                button.innerText = 'READ MORE';
            }
        });
    });
});


// stats icon Count Up Function
function countUp(counter) {
      const target = +counter.getAttribute("data-target");
      const duration = 2000;
      const step = target / (duration / 16);

      let current = 0;

      function updateCounter() {
        current += step;
        if (current < target) {
          counter.innerText = Math.ceil(current);
          requestAnimationFrame(updateCounter);
        } else {
          counter.innerText = target + "+";
        }
      }

      updateCounter();
    }

    document.addEventListener("DOMContentLoaded", () => {
      const counters = document.querySelectorAll(".count");

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const counter = entry.target;
            if (!counter.classList.contains("counted")) {
              countUp(counter);
              counter.classList.add("counted");
              console.log("Counter started:", counter);
            }
          }
        });
      }, { threshold: 0.5 });

      counters.forEach(counter => {
        observer.observe(counter);
        console.log("Observing:", counter);
      });
    });
// Home page functionality

(function () {
    const slidesWrap = document.querySelector('.slides');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev');
    const nextBtn = document.getElementById('next');
    let index = 0;
    let autoplay = true;
    let autoplayDelay = 4500;
    let timer;

    // set initial width (not required for flex but keep for clarity)
    function goTo(i) {
        index = (i + slides.length) % slides.length;
        slidesWrap.style.transform = `translateX(${-index * 100}%)`;
    }

    prevBtn.addEventListener('click', () => {
        goTo(index - 1);
        resetAutoplay();
    });
    nextBtn.addEventListener('click', () => {
        goTo(index + 1);
        resetAutoplay();
    });

    // keyboard navigation (left/right)
    window.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prevBtn.click();
        if (e.key === 'ArrowRight') nextBtn.click();
    });

    // autoplay
    function startAutoplay() {
        if (!autoplay) return;
        timer = setInterval(() => goTo(index + 1), autoplayDelay);
    }
    function resetAutoplay() {
        clearInterval(timer);
        startAutoplay();
    }

    // initialize
    goTo(0);
    startAutoplay();

    // Optional: pause on mouse enter
    document.getElementById('heroSlider').addEventListener('mouseenter', () => clearInterval(timer));
    document.getElementById('heroSlider').addEventListener('mouseleave', () => startAutoplay());
})();

// Features functionality

const featureBoxes = document.querySelectorAll(".feature-box");

featureBoxes.forEach(box => {
    box.addEventListener("click", () => {
        featureBoxes.forEach(b => b.classList.remove("active"));
        box.classList.add("active");
    });
});

//   Customer form functionality

const form = document.getElementById("customerForm");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page reload

    // Simple validation
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!name || !email || !phone) {
        alert("Please fill in all required fields.");
        return;
    }

    // Show success message
    successMsg.style.display = "block";

    // Reset form after submit
    form.reset();
});
// service page
document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".read-more-btn");

  buttons.forEach(button => {
    button.addEventListener("click", function () {
      const card = this.closest(".service-card-page");
      card.classList.toggle("active");

      if (card.classList.contains("active")) {
        this.textContent = "READ LESS"; // or "EXTRACT"
      } else {
        this.textContent = "READ MORE";
      }
    });
  });
});


