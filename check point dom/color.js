document.addEventListener("DOMContentLoaded", function () {
let colorBox = document.getElementById("color-box");
let changeBtn = document.getElementById("change-color-btn");
function getRandomColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];}
    return color;}
    changeBtn.addEventListener("click", function () {
        let randomColor = getRandomColor();
        colorBox.style.backgroundColor = randomColor;});

});