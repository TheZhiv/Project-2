const customMessage = document.querySelector("#customText");
const noteButton = document.querySelector("#noteBtn");
const themeButton = document.querySelector("#themeBtn");

customMessage.textContent = "Gallery";

//Hide and show note
noteButton.addEventListener("click",()=>{
    console.log("Button Clicked");
    const hideStatus = note.classList.toggle("d-none");
    console.log(hideStatus);
    if (hideStatus == true) {
        noteButton.textContent = "Show note"
        noteButton.classList.add("bgUpdate");
    } else if (hideStatus == false) {
        noteButton.textContent = "Hide note"
        noteButton.classList.remove("bgUpdate");
    };
});

//Dark mode toggle
themeButton.addEventListener("click", ()=>{
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeButton.textContent = goDark ? "Light mode" : "Dark mode";
    themeButton.setAttribute("aria-pressed", goDark);
});

function yearLabel(year) {
    if (year == 2025) {
        return "Made last year";
    } else if (year < 2025) {
        return "Made earlier";
    }
        return "Made this year";
    };
    function cardHTML(t) {
        return `
            <div class="col-12 md:col-6 lg:col-4">
                <div class="card h-100">
                    <div class="card-body d-flex flex-column">
                        <h3 class="card-title">"${t.title}"</h3>
                        <img src="${t.source}" width="100%">
                        <p>${t.medium} · ${yearLabel(t.year)}</p>
                        <div class="button">
                            <button type="button" class="btn-solid theme-primary mt-auto save-btn"
                                data-id="${t.id}" aria-pressed="false">Like 👍
                            </button>
                        </div>
                    </div>
                </div>
            </div>`;
}

const artList = document.querySelector("#artList");
artList.innerHTML = "";
for(item of items) {
    artList.innerHTML = artList.innerHTML + cardHTML(item);
};



const likedIds = [];
const likedCount = document.querySelector("#likedCount");
artList.addEventListener("click", event => {
    const btn = event.target.closest(".save-btn");
    if (!btn) return;
        const id = Number(btn.dataset.id);
        const isLiked = btn.classList.toggle("is-liked");
        btn.textContent = isLiked ? "Unlike 👎" : "Like 👍";
        btn.setAttribute("aria-pressed", isLiked);

    if (isLiked) {
        likedIds.push(id);
    } else {
        likedIds.splice(likedIds.indexOf(id), 1);
    }
    likedCount.textContent = likedIds.length;
});