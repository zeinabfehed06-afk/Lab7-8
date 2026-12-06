

// ChatGPT helped me write and understand the JavaScript code.

const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Menu";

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