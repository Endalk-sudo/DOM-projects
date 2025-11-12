// Select navigation buttons
const btnPrev = document.querySelector(".prev-btn");
const btnNext = document.querySelector(".next-btn");

// Select all image elements
const carouselImgs = document.querySelectorAll(".carousel-img");

// Image sources array
const imgSrc = [
  "img/img1.png",
  "img/img2.png",
  "img/img3.png"
];

// Initialize images on load
function setUpImgs() {
  carouselImgs.forEach((img, index) => {
    img.setAttribute("src", imgSrc[index]);
  });
}

setUpImgs();

// Track current index
let currentIndex = 0;

// Helper to update images based on index
function updateCarousel(index) {
  const total = imgSrc.length;

  // Calculate previous, current, and next indices
  const prev = (index - 1 + total) % total;
  const curr = index % total;
  const next = (index + 1) % total;

  // Update image sources
  carouselImgs[0].setAttribute("src", imgSrc[prev]); // Left image
  carouselImgs[1].setAttribute("src", imgSrc[curr]); // Center image
  carouselImgs[2].setAttribute("src", imgSrc[next]); // Right image
}

// Next button logic
btnNext.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % imgSrc.length;
  updateCarousel(currentIndex);
});

// Previous button logic
btnPrev.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + imgSrc.length) % imgSrc.length;
  updateCarousel(currentIndex);
});
