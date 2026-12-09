


const productImage = document.querySelector("#product-image");
const colorName = document.querySelector("#color-name");
const colorButtons = document.querySelectorAll(".color-swatches button");
const moodButtons = document.querySelectorAll(".mood-buttons button");

let selectedColor = "moonlight-white";
let selectedMood = "default";

function updateImage() {
    productImage.src = "img/" + selectedColor + "-" + selectedMood + ".png";
    productImage.alt = "LUMINA One in " + colorName.textContent + " - " + selectedMood;
}

colorButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedColor = button.classList[0];
        colorName.textContent = button.getAttribute("aria-label");
        colorButtons.forEach(function(button) {
            button.classList.remove("active");
});
        button.classList.add("active"); 
        updateImage();
    });
});

moodButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedMood = button.className;
        updateImage();
    });
});