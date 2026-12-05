
// variable declaration/initializations
const recording = [];
let isRecording = false;
let startTime = 0;

// class definition for the drums
class Drums {

  // class constructor taking 3 inputs in its parameters
  constructor(name, file, key) {

    // declares properties for the class using the 3 inputted variables from object declarations
    this.name = name;
    this.key = key;
    this.sound = new Howl({
      src: file,
      volume : 0.5
    });

    // creates button element/variable property
    this.button = document.createElement("button");

    // calls the createButton method
    this.createButton();
  }

  // method that plays the sound file
  playSound() {
    this.sound.play();

    // checks to see if the recording is going
    if (isRecording === true) {

      // pushes the sound along with its recorded time onto the array
      recording.push({
        sound: this.sound,

        // calculates time of recorded sound hit by subtracting the time it was hit in relation to the start time of the recording
        time: Date.now() - startTime
      });
    }
  }

  // method that creates a button
  createButton() {

    // setting the size of the button as well as a label
    this.button.textContent = this.name + " " + this.key;
    this.button.style.width = "200px";
    this.button.style.height = "200px";
    this.button.style.margin = "5px";

    // appends the button to the body of the page
    document.body.append(this.button);

    // creates an event for when the button is clicked 
    this.button.addEventListener("click", () => {

      // plays the sound corresponding to the button clicked by calling playSound method
      this.playSound();
    });
  
  
    // creates an event that runs when a key a button is using is pressed
    document.addEventListener("keydown", (event) => {
      
      // checks that the key pressed is actually one of the keys for each button (q w e r or a)
      if (event.key === this.key) {

        // plays the corresponding sound by calling playSound method
        this.playSound();
      }
    });
  }
}

// function for the start recording button
function startRecording() {

  // clears previous recording by setting array length to 0
  recording.length = 0;

  // stores the time recording started
  startTime = Date.now();

  // sets the recording variable to active
  isRecording = true;
}

// function for stopping the recording
function stopRecording() {

  // sets the recording variable to inactive
  isRecording = false;
}

// function for the play recording button
function playRecording() {

  // runs through each recorded drum sound based on the length of the array
  for (let i = 0; i < recording.length; i++) {

    // stores the currently selected element of the array into recordingSound variable
    const recordingSound = recording[i];

    // plays the sound at its recorded time
    setTimeout(function() {
      recordingSound.sound.play();

    // uses the recorded time in milliseconds as the delay argument
    }, recordingSound.time);
  }
}

// function for creating the buttons
function createRecordButtons(name, action) {

  // creates button element
  const button = document.createElement("button");

  // sets the label and size of the button
  button.textContent = name;
  button.style.width = "150px";
  button.style.height = "50px";
  button.style.margin =  "5px";

  // creates an event listener for when the button is clicked
  button.addEventListener("click", action);

  // appends the button to the body of the page
  document.body.append(button);

}
// creates objects using the Drums class
const kick = new Drums("Kick", "kick.wav", "q");
const snare = new Drums("Snare", "snare.wav", "w");
const openHat = new Drums("Open Hat", "hihat_open.wav", "e");
const closedHat = new Drums("Closed Hat", "hihat_closed.wav", "r");
const clap = new Drums("Clap", "clap.wav", "a");

// function calls to create the recording buttons
createRecordButtons("Record", startRecording);
createRecordButtons("Play Recording", playRecording);
createRecordButtons("Stop", stopRecording);