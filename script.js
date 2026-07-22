const photos = [
  "photo1.jpg",
  "photo2.jpg",
  "photo3.jpg"
];

let current = 0;

function unlock() {
  const pass = document.getElementById("password").value;

  if (pass === "25072006") {

    document.getElementById("login").style.display = "none";
    document.getElementById("main").style.display = "block";

    const music = document.getElementById("music");
    if (music) {
      music.play().catch(() => {});
    }

    typeMessage();
    startSlideshow();
    createHearts();

  } else {
    document.getElementById("wrong").innerHTML = "❌ Wrong Password";
  }
}

function startSlideshow() {
  setInterval(() => {
    current = (current + 1) % photos.length;
    document.getElementById("photo").src = photos[current];
  }, 3000);
}

const message = `🎉 Happy Birthday Abdulbasit ❤️

May Allah bless you with endless happiness,
success, good health and lots of love.

May all your dreams come true.
Have a wonderful birthday! 🎂✨`;

function typeMessage() {
  const box = document.getElementById("typing");
  box.innerHTML = "";

  let i = 0;

  function type() {
    if (i < message.length) {
      box.innerHTML += message.charAt(i);
      i++;
      setTimeout(type, 40);
    }
  }

  type();
}

function createHearts() {
  setInterval(() => {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (20 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 6000);

  }, 400);
}
