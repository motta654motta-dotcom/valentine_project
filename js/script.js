// // Floating hearts animation
// setInterval(() => {
//     const heart = document.createElement("div");
//     heart.innerHTML = "❤️";
//     heart.style.position = "absolute";
//     heart.style.left = Math.random() * 100 + "vw";
//     heart.style.fontSize = Math.random() * 20 + 15 + "px";
//     heart.style.animation = "float 5s linear";
//     document.body.appendChild(heart);

//     setTimeout(() => heart.remove(), 5000);
// }, 400);

// YES button
function yesClicked() {
    document.getElementById("result").innerText =
        "Yayyy!! 💖🥹 Kutty Ponnu said YES!! This just made my heart do a happy dance 💃🕺";

    // Disable NO button
    const noBtn = document.getElementById("noBtn");
    noBtn.hidden = true;

    const yesBtn = document.getElementById("yesBtn");
    yesBtn.hidden = true;
}

// NO button runs away
function moveButton() {
    const btn = document.getElementById("noBtn");
    const container = document.querySelector(".container");

    const containerRect = container.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();

    // Calculate safe boundaries inside container
    const maxX = containerRect.width - btnRect.width - 20;
    const maxY = containerRect.height - btnRect.height - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    btn.style.position = "absolute";
    btn.style.left = randomX + "px";
    btn.style.top = randomY + "px";
}

function openImage(img) {
    const modal = document.getElementById("imgModal");
    const modalImg = document.getElementById("modalImg");

    modal.style.display = "flex";
    modalImg.src = img.src;
}

function closeImage() {
    document.getElementById("imgModal").style.display = "none";
}



const blinkImages = document.querySelectorAll(".bg-blinks img");
const container = document.querySelector(".container");

function blinkRandomImage() {
    const img = blinkImages[Math.floor(Math.random() * blinkImages.length)];

    const imgSize = 70; // same as CSS
    const padding = 20;

    const containerRect = container.getBoundingClientRect();

    let x, y;
    let tries = 0;

    do {
        x = Math.random() * (window.innerWidth - imgSize - padding);
        y = Math.random() * (window.innerHeight - imgSize - padding);
        tries++;
    } while (
        x + imgSize > containerRect.left &&
        x < containerRect.right &&
        y + imgSize > containerRect.top &&
        y < containerRect.bottom &&
        tries < 50
    );

    img.style.left = x + "px";
    img.style.top = y + "px";

    img.style.opacity = "0.22";

    setTimeout(() => {
        img.style.opacity = "0";
    }, 1800);
}

setInterval(blinkRandomImage, 1900);


const music = document.getElementById("bgMusic");

// Restore music state when page loads
window.addEventListener("load", () => {
    const musicTime = sessionStorage.getItem("musicTime");
    const isPlaying = sessionStorage.getItem("musicPlaying");

    if (musicTime) music.currentTime = musicTime;
    if (isPlaying === "true") music.play();
});

// Play video + music (desktop hover)
function playVideoWithMusic(video) {
    video.muted = true; // FORCE mute
    video.play();

    if (music.paused) {
        music.play();
        sessionStorage.setItem("musicPlaying", "true");
    }
}

// Pause on hover out
function pauseVideoWithMusic(video) {
    video.pause();
}

// Mobile tap toggle
function toggleVideoWithMusic(video) {
    if (video.paused) {
        video.muted = true; // FORCE mute
        video.play();
        music.play();
        sessionStorage.setItem("musicPlaying", "true");
    } else {
        video.pause();
        music.pause();
        sessionStorage.setItem("musicPlaying", "false");
    }
}

// Save music state before page change
function keepMusicPlaying() {
    sessionStorage.setItem("musicTime", music.currentTime);
    sessionStorage.setItem("musicPlaying", "true");
}





