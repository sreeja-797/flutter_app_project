function showMessage() {
  // Dynamic alert message
  const userName = prompt("What's your name?");
  
  if (userName) {
    alert(`Hello, ${userName}! Welcome to the webpage.`);
  } else {
    alert("Welcome to the webpage!");
  }

  // Change button text
  const button = document.querySelector("button");
  button.textContent = "Clicked! 🎉";

  // Log a message to the console
  console.log(`${userName || 'Guest'} clicked the button.`);

  // Change background color randomly
  document.body.style.backgroundColor = getRandomColor();
}

// Function to generate a random color
function getRandomColor() {
  const colors = ["#ffcccb", "#d1ffd6", "#cce5ff", "#fff3cd", "#e0ccff"];
  return colors[Math.floor(Math.random() * colors.length)];
}
