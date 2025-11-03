document.addEventListener("DOMContentLoaded", () => {
  let img = document.querySelectorAll("img");
  let Images = document.querySelector(".Images");
  let AddBTN = document.querySelector(".AddBTN");
  let AddInput = document.querySelector(".AddInput");
  let left = document.querySelector(".ArrowLeft");
  let right = document.querySelector(".ArrowRight");
  let index = 0;
  let BTNStop = document.querySelector(".Stop");
  let Stop;

  const Number = Images.children.length -
  function removeActive() {
    img.forEach((image) => {
      image.classList.remove("Active");
    });
  }

  function ArrowLeft() {
    if (index == 0) {
      return;
    }
    removeActive();
    index--;
    img[index].classList.add("Active");
  }

  function ArrowRight() {
    if (index == Number) {
      return;
    }
    removeActive();
    index++;
    img[index].classList.add("Active");
  }

  function Play() {
    Stop = setInterval(() => {
      removeActive();
      if (index == Number) {
        clearInterval(Stop);
        index = Number;
      } else {
        index++;
      }
      img[index].classList.add("Active");
    }, 5000);
  }
  Play();
  let Playing = true;
  BTNStop.addEventListener("click", () => {
    if (Playing) {
      clearInterval(Stop);
      BTNStop.textContent = "Play";
      BTNStop.classList.add("Play");
    } else {
      Play();
      BTNStop.textContent = "Stop";
      BTNStop.classList.remove("Play");
    }
    Playing = !Playing;
  });
  left.addEventListener("click", () => {
    ArrowLeft();
  });
  right.addEventListener("click", () => {
    ArrowRight();
  });
  AddBTN.addEventListener("click", () => {
    if (AddInput.value === "") {
      alert("Please enter a valid image URL");
      return;
    } else {
      let Link = AddInput.value;
      let NewImage = document.createElement("img");
      NewImage.setAttribute("src" , Link);
      Images.append(NewImage);
      img = document.querySelectorAll("img");
    }
  });
});
