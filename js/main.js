

// ChatGPT helped me write and understand the JavaScript code.

const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Welcome to Campus Cafe";

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

// Hide and show note
noteBtn.addEventListener("click", function () {
    note.classList.toggle("d-none");

    if (note.classList.contains("d-none")) {
        noteBtn.textContent = "Show note";
        noteBtn.setAttribute("aria-expanded", "false");
    } else {
        noteBtn.textContent = "Hide note";
        noteBtn.setAttribute("aria-expanded", "true");
    }
});

const themeBtn = document.querySelector("#themeBtn");
const html = document.documentElement;

// Dark mode
themeBtn.addEventListener("click", function () {
    if (html.getAttribute("data-bs-theme") === "dark") {
        html.setAttribute("data-bs-theme", "light");
        themeBtn.textContent = "Dark mode";
        themeBtn.setAttribute("aria-pressed", "false");
    } else {
        html.setAttribute("data-bs-theme", "dark");
        themeBtn.textContent = "Light mode";
        themeBtn.setAttribute("aria-pressed", "true");
    }
});

// Show price
function priceLabel(price) {
    if (price === 0) {
        return "Free";
    } else if (price < 5) {
        return "Under $5";
    } else {
        return `$${price}`;
    }
}


// Create cards
function cardHTML(item) {
    return `
        <div class="col-12 col-md-6 col-lg-4">
            <div class="card h-100">
                <div class="card-body">
                    <h2 class="h5">${item.title}</h2>
                    <p>${item.category}</p>
                    <p>${priceLabel(item.price)}</p>
                    <button type="button"
                        class="btn btn-outline-primary save-btn"
                        data-id="${item.id}"
                        aria-pressed="false">
                        Save
                    </button>
                </div>
            </div>
        </div>
    `;
}


const tourList = document.querySelector("#tourList");

tourList.innerHTML = items.map(cardHTML).join("");

const savedCount = document.querySelector("#savedCount");
let count = 0;

savedCount.textContent = count;
savedCount.setAttribute("role", "status");


// Save items
tourList.addEventListener("click", function (event) {
    const button = event.target.closest(".save-btn");

    if (!button) {
        return;
    }

    button.classList.toggle("is-saved");

    if (button.classList.contains("is-saved")) {
        button.textContent = "Saved";
        button.setAttribute("aria-pressed", "true");
        count = count + 1;
    } else {
        button.textContent = "Save";
        button.setAttribute("aria-pressed", "false");
        count = count - 1;
    }

    savedCount.textContent = count;
});