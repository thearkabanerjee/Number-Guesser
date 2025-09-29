    // Random age between 1 and 100
    const age = Math.floor(Math.random() * 100) + 1;

    function checkGuess() {
      let guess = document.getElementById("guessInput").value;
      let message = "";

      if (!guess) {
        message = "Please enter a number!";
      } else if (guess == age) {
        message = "🎉 Correct! My age is " + age;
      } else if (guess < age) {
        message = "Too low! Try a higher number.";
      } else {
        message = "Too high! Try a lower number.";
      }

      document.getElementById("message").textContent = message;
    }