Initialize();
let allCardsElement = document.querySelectorAll(".card");
let counter = 0;
let currentClickedCards = [];
let wrongTriesCounter = 0;
let knownCards = 0;
let restartButton = document.querySelector(".restart");
// restartButton.onclick = () => {
//     location.reload();
// }
allCardsElement.forEach((card) => {
  let imgElement = document.querySelectorAll(".card img");
  //   console.log(imgElement);

  card.onclick = () => {
    if (currentClickedCards.length === 2) return;
    if (currentClickedCards) cardIndex = parseInt(card.getAttribute("index"));
    card.children[0].src = `images/card${cardIndex + 1}.png`;
    currentClickedCards.push(card);
    card.classList.add("clicked");
    if (currentClickedCards.length === 2) {
      let IsSame = AreIdenticalCards();
      if (IsSame) {
        console.log(currentClickedCards);
        knownCards += 2;
        console.log(knownCards);
        currentClickedCards = [];
        if (knownCards === 20) {
          let restartButton = document.querySelector(".restart");
          restartButton.classList.add("show");
          restartButton.onclick = () => {
            location.reload();
          };
        }
      } else {
        setTimeout(returnFlippedCards, 600);
        increaseWrongTries();
      }
    }
  };
});

function Initialize() {
  addRestOfCards();
  shuffleCards();
}
function increaseWrongTries() {
  wrongTriesCounter++;
  let wrongTriesElement = document.querySelector(".tries-number");
  wrongTriesElement.textContent = `${wrongTriesCounter}`;
}
function getRandomIndex() {
  return Math.floor(Math.random() * 10);
}

function returnFlippedCards() {
  currentClickedCards.forEach((card) => {
    card.children[0].src = "images/question-mark.png";
    removeClickedClass(card);
  });
  currentClickedCards = [];
}

function removeClickedClass(card) {
  card.classList.remove("clicked");
}
function AreIdenticalCards() {
  return (
    currentClickedCards[0].children[0].src ===
    currentClickedCards[1].children[0].src
  );
}

function addRestOfCards() {
  let allCardsElement = document.querySelectorAll(".card");
  let cardsHolder = document.querySelector(".cards");
  allCardsElement.forEach((card) => {
    let randomIndex = getRandomIndex();
    card.setAttribute("index", `${randomIndex}`);
    let clone = card.cloneNode(true);
    cardsHolder.appendChild(clone);
  });
}

function shuffleCards() {
  let cardsHolder = document.querySelector(".cards");
  shuffleChildren(cardsHolder);
}

function shuffleChildren(parent) {
  const children = Array.from(parent.children);

  for (let i = children.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [children[i], children[j]] = [children[j], children[i]];
  }
  children.forEach((child) => parent.appendChild(child));
} // [c1,c2,c3,c4,c5,c6....] >>> [c5,c2,1,c4,c3....]
