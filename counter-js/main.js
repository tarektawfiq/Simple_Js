document.addEventListener("DOMContentLoaded", ()=> {
    // Variables
    let increase = document.querySelector(".increase");
    let Decrease = document.querySelector(".decrease");
    let Reset = document.querySelector(".reset");
    let input = document.querySelector("input[type=number]");
    let set = document.querySelector(".set");
    let value = document.querySelector(".value");
    let max = document.querySelector(".max");
    let MaxVal = null;

    // fn
    function IncreaseNumber() {
        let increaseN = Number(value.textContent);
        if (MaxVal === null || MaxVal != increaseN) {
            increaseN++
        }
        return increaseN;
    }

    function DecreaseNumber() {
        let increaseN = Number(value.textContent);
        if (increaseN > 0) {
            increaseN--
        }
        return increaseN;
    }

    function SetMax () {
        MaxVal = input.value;
        return MaxVal;
    }

    // Events
    increase.addEventListener("click" , ()=> {
        value.textContent = IncreaseNumber();
    });

    Decrease.addEventListener("click" , ()=> {
        value.textContent = DecreaseNumber();
    });

    Reset.addEventListener("click" , ()=> {
        value.textContent = 0;
    });

    set.addEventListener("click" , ()=> {
        max.textContent = `Maximum: ${SetMax()}`
        if (Number(MaxVal) < Number(value.textContent)) {
            value.textContent = 0;
        }
    });

});