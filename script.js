let notes = JSON.parse(localStorage.getItem("notes")) || [];
let theme = localStorage.getItem("theme") || "light";

document.body.classList.add(theme);

function saveToStorage() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function addNote() {
    let input = document.getElementById("noteInput");
    let text = input.value.trim();
    if (text === "") return;

    let date = new Date();
    let time = date.toLocaleString();

    notes.unshift({ text, time });
    saveToStorage();
    input.value = "";
    displayNotes();
}

function displayNotes(filter="") {
    let list = document.getElementById("notesList");
    list.innerHTML = "";

    notes
    .filter(note => note.text.toLowerCase().includes(filter.toLowerCase()))
    .forEach((note, index) => {

        let li = document.createElement("li");
        li.innerHTML = `
            <div>${note.text}</div>
            <div class="note-time">${note.time}</div>
        `;

        let btnDiv = document.createElement("div");
        btnDiv.className = "note-buttons";

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.onclick = () => {
            let updated = prompt("Edit note:", note.text);
            if (updated) {
                notes[index].text = updated;
                saveToStorage();
                displayNotes();
            }
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.onclick = () => {
            notes.splice(index, 1);
            saveToStorage();
            displayNotes();
        };

        btnDiv.appendChild(editBtn);
        btnDiv.appendChild(deleteBtn);
        li.appendChild(btnDiv);

        list.appendChild(li);
    });
}

document.getElementById("noteInput").addEventListener("keydown", function(e){
    if (e.ctrlKey && e.key === "Enter") addNote();
});

document.getElementById("searchInput").addEventListener("input", function(){
    displayNotes(this.value);
});

function toggleTheme() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");

    let currentTheme = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", currentTheme);
}

displayNotes();