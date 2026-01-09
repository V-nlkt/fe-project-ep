const slides = document.querySelectorAll(".banner-slide");
const prevBtn = document.querySelector(".banner-btn.prev");
const nextBtn = document.querySelector(".banner-btn.next");

let index = 0;
let timer;

function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");
}

function nextSlide() {
    index = (index + 1) % slides.length;
    showSlide(index);
}

function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
}

nextBtn.onclick = () => {
    nextSlide();
    resetAuto();
};

prevBtn.onclick = () => {
    prevSlide();
    resetAuto();
};

function autoSlide() {
    timer = setInterval(nextSlide, 4000);
}

function resetAuto() {
    clearInterval(timer);
    autoSlide();
}

autoSlide();
