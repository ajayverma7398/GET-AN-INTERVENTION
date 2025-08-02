// Play video on button click
document.getElementById("playButton").addEventListener("click", function () {
  this.style.display = "none";
  const video = document.getElementById("promoVideo");
  video.style.display = "block";
  video.play();
});

// Optional: Prevent form submission (demo)
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for contacting us!");
  this.reset();
});

// Hamburger menu toggle for mobile
const hamburgerBtn = document.getElementById("hamburgerBtn");
const mainNav = document.getElementById("mainNav");
hamburgerBtn.addEventListener("click", function () {
  mainNav.classList.toggle("open");
});

let currentIndex = 0;
const wrapper = document.getElementById("testimonialWrapper");
const totalSlides = wrapper.children.length;
const dotsContainer = document.getElementById("dots");

// Create dots
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("span");
  dot.onclick = () => showSlide(i);
  dotsContainer.appendChild(dot);
}
updateDots();

function showSlide(index) {
  currentIndex = (index + totalSlides) % totalSlides;
  wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
  updateDots();
}

function nextSlide() {
  showSlide(currentIndex + 1);
}

function prevSlide() {
  showSlide(currentIndex - 1);
}

function updateDots() {
  const dots = dotsContainer.querySelectorAll("span");
  dots.forEach((dot) => dot.classList.remove("active"));
  if (dots[currentIndex]) dots[currentIndex].classList.add("active");
}
