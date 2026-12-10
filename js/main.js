const themeBtn = document.querySelector("#themeBtn");
const savedCount = document.querySelector("#savedCount");
const clubList = document.getElementById("clubList");
const message = document.getElementById("fieldTextarea");
const charCount = document.getElementById("charCount");

//dark mode
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
  localStorage.setItem("theme", goDark ? "dark" : "light");
});

//restores saved theme when page loads
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-bs-theme", "dark");
  themeBtn.textContent = "Light mode";
  themeBtn.setAttribute("aria-pressed", "true");
}

//builds the html for club card automatically
function cardHTML(club) {
  return `
        <div class="col-12 md:col-6 lg:col-4">
            <article class="card h-100">
            <img src="${club.image}" class="card-img-top" alt="${club.alt}" loading="lazy">
                <div class="card-body d-flex flex-column">
                    <p class="card-meta">${club.category}</p>
                    <h2 class="card-title h5">${club.title}</h2>
                    <p class="card-text">${club.description}</p>

                    <div class="club-extra" id="extra-${club.id}" hidden>
                        <p>President: ${club.president}</p>
                        <p>Contact: <a href="mailto:${club.email}">${club.email}</a></p>
                    </div>

                    <div class="d-flex gap-2 mt-auto">
                        <button type="button" class="btn-solid theme-primary details-btn"
                            aria-expanded="false" aria-controls="extra-${club.id}">Details</button>
                        <button type="button" class="btn-solid theme-primary save-btn"
                            data-id="${club.id}" aria-pressed="false">Save</button>
                    </div>
                </div>
            </article>
        </div>`;
}

//renders all the cards onto the index page
function renderCards(list) {
  clubList.innerHTML = list.map(cardHTML).join("");
}

//character counter for contact message
if (message) {
  message.addEventListener("input", () => {
    charCount.textContent = `${message.value.length} / 500 minimum`;
  });
}

//as club list is only used on one page, contain in  this so it only runs on index.html
if (clubList) {
  //to save club
  clubList.addEventListener("click", (event) => {
    const btn = event.target.closest(".save-btn");
    if (!btn) return;

    const isSaved = btn.classList.toggle("is-saved");
    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", String(isSaved));
    savedCount.textContent = clubList.querySelectorAll(".is-saved").length;
  });

  //to toggle details
  clubList.addEventListener("click", (event) => {
    const btn = event.target.closest(".details-btn");
    if (!btn) return;

    const extra = document.getElementById(btn.getAttribute("aria-controls"));
    const isOpen = btn.getAttribute("aria-expanded") === "true";

    extra.hidden = isOpen;
    btn.setAttribute("aria-expanded", String(!isOpen));
    btn.textContent = isOpen ? "Details" : "Hide details";
  });

  renderCards(clubs);
}
