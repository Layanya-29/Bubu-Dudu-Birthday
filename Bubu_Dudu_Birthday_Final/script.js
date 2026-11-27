
(() => {
  "use strict";

  const SECRET_PIN = "2829";
  let enteredPIN = "";

  const screens = document.querySelectorAll(".screen");
  const keypad = document.getElementById("keypad");
  const pinMessage = document.getElementById("pin-message");
  const pinDots = document.querySelectorAll(".pin-dot");

  function showScreen(screenId) {
    const target = document.getElementById(screenId);

    if (!target) {
      console.error("Screen not found:", screenId);
      return;
    }

    screens.forEach(screen => {
      screen.classList.remove("active");

      // Pause videos on hidden screens
      screen.querySelectorAll("video").forEach(video => {
        video.pause();
      });
    });

    target.classList.add("active");

    // Play videos on the visible screen
    target.querySelectorAll("video").forEach(video => {
      video.currentTime = 0;

      const playPromise = video.play();

      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function updatePINDots() {
    pinDots.forEach((dot, index) => {
      dot.textContent = enteredPIN[index] ? "♥" : "♡";
    });
  }

  function resetPIN() {
    enteredPIN = "";
    updatePINDots();

    if (pinMessage) {
      pinMessage.textContent = "A little key to unlock your surprise.";
      pinMessage.style.color = "";
    }
  }

  function addDigit(digit) {
    if (enteredPIN.length >= 4) return;

    enteredPIN += digit;
    updatePINDots();

    if (enteredPIN.length === 4) {
      checkPIN();
    }
  }

  function checkPIN() {
    if (enteredPIN === SECRET_PIN) {
      if (pinMessage) {
        pinMessage.textContent = "Correct! Your surprise is ready! 💗";
      }

      setTimeout(() => {
        resetPIN();
        showScreen("birthday-screen");
      }, 450);

    } else {
      if (pinMessage) {
        pinMessage.textContent = "Wrong password! Try again, Dudu. 💗";
        pinMessage.style.color = "#d83265";
      }

      setTimeout(() => {
        resetPIN();
        showScreen("wrong-screen");
      }, 500);
    }
  }

  // PIN keypad: exactly one delegated click listener
  if (keypad) {
    keypad.addEventListener("click", event => {
      const digitButton = event.target.closest("[data-digit]");

      if (digitButton) {
        addDigit(digitButton.dataset.digit);
        return;
      }

      if (event.target.closest("#erase")) {
        enteredPIN = enteredPIN.slice(0, -1);
        updatePINDots();

        if (pinMessage) {
          pinMessage.textContent = "A little key to unlock your surprise.";
          pinMessage.style.color = "";
        }

        return;
      }

      if (event.target.closest("#submit-pin")) {
        if (enteredPIN.length === 4) {
          checkPIN();
        } else if (pinMessage) {
          pinMessage.textContent = "Enter all 4 digits first, Dudu! 💗";
        }
      }
    });
  }

  // All page navigation buttons
  document.addEventListener("click", event => {
    const navigationButton = event.target.closest("[data-go]");

    if (!navigationButton) return;

    const destination = navigationButton.dataset.go;

    if (destination === "pin-screen") {
      resetPIN();
    }

    showScreen(destination);
  });

  // Wrong password retry
  const tryAgainButton = document.getElementById("try-again");

  if (tryAgainButton) {
    tryAgainButton.addEventListener("click", () => {
      resetPIN();
      showScreen("pin-screen");
    });
  }

  // Restart the complete birthday story
  const restartButton = document.getElementById("restart");

  if (restartButton) {
    restartButton.addEventListener("click", () => {
      resetPIN();
      showScreen("intro-screen");
    });
  }

  // Start at opening page
  showScreen("intro-screen");

})();
