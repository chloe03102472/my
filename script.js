
const darkBtn = document.querySelector("#darkBtn");

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  darkBtn.setAttribute("aria-pressed", document.body.classList.contains("dark"));
});


const fishPhoto = document.querySelector("#fishPhoto");
const fishButtons = document.querySelectorAll("#fish-gallery button");

fishButtons.forEach(button => {
  button.addEventListener("click", () => {
    const smallPhoto = button.querySelector("img");
    fishPhoto.src = smallPhoto.src;
    fishPhoto.alt = smallPhoto.alt;
  });
});


const ricePhoto = document.querySelector("#ricePhoto");
const riceButtons = document.querySelectorAll("#rice-gallery button");

riceButtons.forEach(button => {
  button.addEventListener("click", () => {
    const smallPhoto = button.querySelector("img");
    ricePhoto.src = smallPhoto.src;
    ricePhoto.alt = smallPhoto.alt;
  });
});


const maraPhoto = document.querySelector("#maraPhoto");
const maraButtons = document.querySelectorAll("#mara-gallery button");

maraButtons.forEach(button => {
  button.addEventListener("click", () => {
    const smallPhoto = button.querySelector("img");
    maraPhoto.src = smallPhoto.src;
    maraPhoto.alt = smallPhoto.alt;
  });
});
