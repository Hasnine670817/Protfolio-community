

const bavBtn = document.getElementById("nav-btn");
const navbar = document.getElementById("navbar");

bavBtn.addEventListener("click", (e) => {
    navbar.classList.toggle("slide");

    e.stopPropagation();
});

navbar.addEventListener("click", (e) => {
    e.stopPropagation();
});

document.addEventListener("click", () => {
    navbar.classList.remove("slide");
});