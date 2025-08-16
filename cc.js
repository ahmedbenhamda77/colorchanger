document.addEventListener("DOMContentLoaded", () => {
    const box = document.getElementById("color-box");
    const btn = document.getElementById("changeColorBtn");

    
    function getRandomColor() {
        const r = Math.random() * 255;
        const g = Math.random() * 255;
        const b = Math.random() * 255;
        return `rgb(${r}, ${g}, ${b})`;
    }

    btn.addEventListener("click", () => {
        box.style.backgroundColor = getRandomColor();
    });
});