const birthdayDate = new Date("March 18, 2026 00:00:00").getTime();
const mainMessage = document.getElementById("mainMessage");
const countdown = document.getElementById("countdown");
const dailyQuote = document.getElementById("dailyQuote");
const music = document.getElementById("birthdayMusic");

const quotes = [
  "You are my favorite person 💖",
  "Devil but with angel heart 😈❤️",
  "Your smile is my happiness ✨",
  "Counting days for your big day 🎂",
  "You deserve the world 🌎",
  "Advance Happy Birthday My Devil 💕"
];

const today = new Date();
dailyQuote.innerHTML = quotes[today.getDate() % quotes.length];

const interval = setInterval(function () {

  const now = new Date().getTime();
  const distance = birthdayDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  countdown.innerHTML = days + "d " + hours + "h "
    + minutes + "m " + seconds + "s ";

  if (distance < 0) {
    clearInterval(interval);

    countdown.innerHTML = "";
    mainMessage.innerHTML = "🎉 HAPPY BIRTHDAY DEVIL 🎉";

    document.body.classList.add("shake");

    // Play Music
    music.play();

    // Confetti Blast
    confetti({
      particleCount: 300,
      spread: 150,
      origin: { y: 0.6 }
    });

    // Fireworks
    const fireworks = new Fireworks.default(document.body, {
      rocketsPoint: 50,
      hue: { min: 0, max: 360 },
      delay: { min: 10, max: 20 },
      speed: 3,
      acceleration: 1.05,
      friction: 0.95,
      gravity: 1.5,
      particles: 100,
      trace: 5,
      explosion: 6
    });

    fireworks.start();

    setTimeout(() => {
      fireworks.stop();
    }, 15000);

    // Floating Hearts
    setInterval(() => {
      const heart = document.createElement("div");
      heart.className = "heart";
      heart.innerHTML = "❤️";
      heart.style.left = Math.random() * 100 + "vw";
      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 6000);
    }, 300);
  }

}, 1000);
