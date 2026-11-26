"use strict";

function openCharacterBio(characterKey) {
  const character = characterInfo[characterKey];
  if (!character) return;
}

document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => openCharacterBio(button.dataset.open));
});

closeButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
