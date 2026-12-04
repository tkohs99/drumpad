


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
    })

    // creates button element/variable property
    this.button = document.createElement("button");

    // calls the createButton method
    this.createButton();
  }

  // method that plays the sound file
  playSound() {
    this.sound.play();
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
        this.playSound()
      }
    });
  }
}


// creates objects using the Drums class
const kick = new Drums("Kick", "kick.wav", "q");
const snare = new Drums("Snare", "snare.wav", "w");
const openHat = new Drums("Open Hat", "hihat_open.wav", "e");
const closedHat = new Drums("Closed Hat", "hihat_closed.wav", "r");
const clap = new Drums("Clap", "clap.wav", "a");