const images = [
    "images/product1.png",
    "images/product2.png",
    "images/product3.png",
    "images/product4.png"
];

let index = 0;
const mainImage = document.getElementById("mainImage");
const thumbs = document.querySelectorAll(".thumbs img");

function showImage(i) {
    index = i;
    mainImage.src = images[index];
    thumbs.forEach(t => t.classList.remove("active"));
    thumbs[index].classList.add("active");
}

document.querySelector(".gallery-btn.next").onclick = () => {
    showImage((index + 1) % images.length);
};

document.querySelector(".gallery-btn.prev").onclick = () => {
    showImage((index - 1 + images.length) % images.length);
};

thumbs.forEach((img, i) => {
    img.onclick = () => showImage(i);
});
