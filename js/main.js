const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () =>{
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", goDark);
})

const savedCount = document.querySelector("#savedCount");

tourList.innerHTML = items.map(cardHTML).join("");

tourList.addEventListener("click", (event) =>{

    const btn = event.target.closest(".save-btn");
    if (!btn) return;

    const isSaved = btn.classList.toggle("is-saved");
    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", String(isSaved));

    savedCount.textContent = tourList.querySelectorAll(".is-saved").length


})

//cards//

function cardHTML(item){

    return `
        <div class ="col-12 col-md-6 col-lg-4">
            <div class="card h-100">
                <div class="card-body d-flex flex-column">
                    <h3 class="card-title">${item.title}</h3>
                    <p>${item.category} · ${priceLabel(item.price)}</p>
                    <button type="button" class="btn-solid theme-primary mt-auto save-btn"
                    data-id="${item.id}" aria-pressed="false">Save</button>
                </div>
            </div>
        </div>`;

}

function renderCards(list) {
  const container = document.getElementById("tourList");
  container.innerHTML = list.map(createCard).join("");
}

renderCards(tours);