// variables (use let/const to avoid accidental globals)
const buttonColours = ["red", "blue", "green", "yellow"];
let gamePattern = [];
let userClickedPattern = [];
let level = 0;
let started = false;
let canClick = true; // prevents user clicks while sequence animation is playing

// start game on key press (only once)
$(document).keypress(function () {
  if (!started) {
    $("#level-title").text("Level " + level);
    started = true;
    nextSequence();

  }
});

// button click handler
$(".btn").on("click", function () {
  if (!canClick) return; // ignore clicks when disabled

  const userChosenColour = $(this).attr("id");
  userClickedPattern.push(userChosenColour);

  playSound(userChosenColour);
  animatePress(userChosenColour);

  // check the latest user input
  checkAnswer(userClickedPattern.length - 1);
  console.log("User clicked:", userChosenColour);
});

function checkAnswer(currentLevel) {
  if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
    // if user finished the whole sequence correctly
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(function () {
        nextSequence();
      }, 1000);
    }
  } else {
    // wrong answer
    playSound("wrong");
    $("body").addClass("game-over");
    $("#level-title").text("Game Over, Press Any Key to Restart");

    setTimeout(function () {
      $("body").removeClass("game-over");
    }, 200);

    startOver();
  }
}

function nextSequence() {
  // reset user's pattern for the new level
  userClickedPattern = [];

  level++;
  $("#level-title").text("Level " + level);

  // disable clicks while showing the flash
  canClick = false;

  const randomNumber = Math.floor(Math.random() * 4);
  const randomChosenColour = buttonColours[randomNumber];
  gamePattern.push(randomChosenColour);

  // flash + sound
  $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);
  playSound(randomChosenColour);

  // re-enable clicks after animation (tweak delay if needed)
  setTimeout(function () {
    canClick = true;
  }, 350);
}

function playSound(color) {
  const audio = new Audio("sounds/" + color + ".mp3");
  audio.play();
}

function animatePress(currentColour) {
  $("#" + currentColour).addClass("pressed");
  setTimeout(function () {
    $("#" + currentColour).removeClass("pressed");
  }, 100);
}

function startOver() {
  gamePattern = [];
  userClickedPattern = [];
  level = 0;
  started = false;
  canClick = true;
}
