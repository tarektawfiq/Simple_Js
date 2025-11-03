document.addEventListener("DOMContentLoaded", () => {
  let Cards = document.querySelectorAll(".card");
  let Letters = ["A", "B", "C", "D", "E", "F"];
  let lockBoard = false;
  let firstCard = null;

  let pairs = [];
  Letters.forEach((l) => {
    pairs.push(l, l);
  });

  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }

  if (Cards.length > pairs.length) {
    pairs = pairs.concat(pairs).slice(0, Cards.length);
  }

  Cards.forEach((card, i) => {
    card.setAttribute("data-letter", pairs[i]);
    card.textContent = "?";

    card.addEventListener("click", () => {
      if (lockBoard) return;
      if (card.classList.contains("Active") || card.classList.contains("Done"))
        return;

      card.textContent = card.getAttribute("data-letter");
      card.classList.add("Active");

      if (!firstCard) {
        firstCard = card;
      } else {
        let secondCard = card;
        lockBoard = true;
        if (
          firstCard.getAttribute("data-letter") ===
          secondCard.getAttribute("data-letter")
        ) {
          setTimeout(() => {
            firstCard.classList.remove("Active");
            secondCard.classList.remove("Active");
            firstCard.classList.add("Done");
            secondCard.classList.add("Done");
            firstCard = null;
            lockBoard = false;

            let doneCards = document.querySelectorAll(".Done");
            if (doneCards.length === Cards.length) {
              setTimeout(() => {
                alert("Your Mission Is Done");
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
              }, 300);
            }
          }, 400);
        } else {
          setTimeout(() => {
            firstCard.textContent = "?";
            secondCard.textContent = "?";
            firstCard.classList.remove("Active");
            secondCard.classList.remove("Active");
            firstCard = null;
            lockBoard = false;
          }, 1000);
        }
      }
    });
  });
});
