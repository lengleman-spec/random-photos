// Grab button and store it as a variable to use
const imageContainerEl = document.querySelector(".image-container");
const btnEl = document.querySelector(".btn");

btnEl.addEventListener("click", () => {});

function addNewImages() {
  const newImgEl = document.createElement("img");
  newImgEl.src = `https://picsum.photos/300?random=${Math.floor(Math.random()) * 2000}`;
}
