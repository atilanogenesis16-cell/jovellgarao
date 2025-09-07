const slider = document.getElementById("slider");
const slideWidth = slider.offsetWidth;
const numSlides = slider.children.length;
const currentSlide = 0;
let isAnimating = false;

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function animateSlide(newCurrentSlide) {
    if (isAnimating) return;
    isAnimating = true;

    slider.style.transform = `translateX(-${newCurrentSlide * slideWidth}px)`;

    setTimeout(() => {
        currentSlide = newCurrentSlide;
        isAnimating = false;
    }, 500);
}

nextBtn.addEventListener("click", () => {
    animateSlide(currentSlide === numSlides - 1 ? 0 : currentSlide + 1);
});

prevBtn.addEventListener("click", () => {
    animateSlide(currentSlide === 0 ? numSlides - 1 : currentSlide - 1);
});
  
