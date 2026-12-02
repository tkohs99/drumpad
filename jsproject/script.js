


// function creates each drumpad button when called
function createDrums(name, file, key) {

  // creates variable for the input sound file sets volume to half for the sake of your ears
  const sound = new Howl({
    src: file,
    volume : 0.5
  })

  // creates button element/variable
  const button = document.createElement("button");

  // setting the size of the button as well as a label
  button.textContent = name + " " + key;
  button.style.width = "200px";
  button.style.height = "200px";
  button.style.margin = "5px";

  // appends the button to the body of the page
  document.body.append(button);

  // creates an event for when the button is pressed
  button.addEventListener("click", function() {

    // plays the sound corresponding to the button clicked by calling playSound function
    playSound(sound);
  });
  
  // creates an event that runs when a key a button is using is pressed
  document.addEventListener("keydown", function(event){
    
    // checks that the key pressed is actually one of the keys for each button (q w e r or a)
    if (event.key === key) {

      //plays the corresponding sound by calling playSound function
      playSound(sound)
    }
  })
}

// function that takes the inputted sound and plays it
function playSound(sound) {
  sound.play();
}

// function calls to create each button when script is run
createDrums("Kick", "kick.wav", "q")
createDrums("Snare", "snare.wav", "w")
createDrums("Open Hat", "hihat_open.wav", "e")
createDrums("Closed Hat", "hihat_closed.wav", "r")
createDrums("Clap", "clap.wav", "a")