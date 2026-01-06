let lastScrollY = window.scrollY;
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;

  // If scrolling down and not at the very top
  if (currentScrollY > lastScrollY && currentScrollY > 0) {
    navbar.classList.add("navbar--hidden");
  } else {
    // Scrolling up
    navbar.classList.remove("navbar--hidden");
  }

  lastScrollY = currentScrollY;
});

// Countdown Timer Logic
const countdownTarget = new Date();
countdownTarget.setDate(countdownTarget.getDate() + 14); // Set target to 14 days from now

function updateCountdown() {
  const now = new Date().getTime();
  const distance = countdownTarget - now;

  if (distance < 0) {
    clearInterval(timerInterval);
    document.getElementById("timer").innerHTML = "EXPIRED";
    // Optional: Trigger onComplete callback here
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = days.toString().padStart(2, '0');
  document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
  document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
  document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
}

const timerInterval = setInterval(updateCountdown, 1000);
updateCountdown(); // Initial call to avoid 1s delay
