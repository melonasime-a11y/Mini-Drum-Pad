const drumPad = {
    play(key) {
      const sound = getSoundFileByKey(key);
      playSound(sound);
    },
  
    animate(key) {
      animateButtonByKey(key);
    },
  
    handleInput(key) {
      this.play(key);
      this.animate(key);
    }
  };
  



const buttons = document.querySelectorAll('.drum-btn');
buttons.forEach(button => {
    button.addEventListener("click", function () {
      const key = this.dataset.key;
  
      drumPad.handleInput(key);

        });
  });
  
  function getSoundFileByKey(key) {
    switch (key) {
      case "a":
        return "sounds/kick.wav";
      case "s":
        return "sounds/snare.wav";
      case "d":
        return "sounds/tom.wav";
      case "j":
        return "sounds/clap.wav";
      case "k":
        return "sounds/hihat.wav";
      case "l":
        return "sounds/boom.wav";
      default:
        return null;
    }
  }
  function playSound(soundFile) {
    if (!soundFile) return;
  
    const audio = new Audio(soundFile);
    audio.play();
  }
  function animateButtonByKey(key) {
    const button = document.querySelector(`.drum-btn[data-key="${key}"]`);
    if (!button) return;
  
    button.classList.add("active");
  
    setTimeout(() => {
      button.classList.remove("active");
    }, 100);
  }
  document.addEventListener("keydown", function (event) {
    const key = event.key.toLowerCase();
    withLogging("keypress", () => drumPad.handleInput(key));

  });
  function withLogging(actionName, callback) {
    console.log("Action:", actionName);
    callback();
  }
  
  
  