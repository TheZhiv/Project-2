const noteButton = document.querySelector("#noteBtn");
const themeButton = document.querySelector("#themeBtn");

//Dark mode toggle
themeButton.addEventListener("click", ()=>{
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeButton.textContent = goDark ? "Light mode" : "Dark mode";
    themeButton.setAttribute("aria-pressed", goDark);
});