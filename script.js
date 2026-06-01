window.addEventListener("load", () => {
    document.getElementById("letter").classList.add("show");
});

const photos = document.querySelectorAll(".photo");

photos.forEach(photo => {
    photo.addEventListener("click", () => {
        alert("💙 Messi, el mejor de todos los tiempos. ⚽");
    });
});

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "💙";

    heart.style.left = Math.random() * window.innerWidth + "px";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 5 + 4 + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 500);