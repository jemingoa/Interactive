/* ---------- PROFILE IMAGE ---------- */
const profilePic = document.getElementById("profilePic");
const fileInput = document.getElementById("fileInput");

profilePic.addEventListener("click", () => {
    fileInput.click();
    console.log("Profile image clicked");
});

fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    const reader = new FileReader();

    reader.onload = function(e) {
        profilePic.src = e.target.result;
        localStorage.setItem("profilePic", e.target.result);
        console.log("Profile picture updated");
    };

    reader.readAsDataURL(file);
});

/* ---------- EDIT TEXT ---------- */
function editText(id) {
    const el = document.getElementById(id);
    const input = document.createElement("input");
    input.value = el.innerText;

    el.replaceWith(input);
    input.focus();

    input.addEventListener("blur", save);
    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") save();
    });

    function save() {
        const newEl = document.createElement(el.tagName.toLowerCase());
        newEl.id = id;
        newEl.innerText = input.value;
        input.replaceWith(newEl);

        localStorage.setItem(id, input.value);
        console.log(id + " edited: " + input.value);
    }
}

/* ---------- ADD ITEM ---------- */
function addItem(listId) {
    const list = document.getElementById(listId);
    const input = document.createElement("input");

    list.after(input);
    input.focus();

    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            const li = document.createElement("li");
            li.textContent = input.value;
            li.draggable = true;
            list.appendChild(li);

            console.log(listId + " added: " + input.value);

            input.remove();
            saveList(listId);
        }
    });
}

/* ---------- DELETE SELECTED ---------- */
function deleteSelected(listId) {
    const list = document.getElementById(listId);
    const items = list.querySelectorAll(".highlight");

    items.forEach(item => {
        console.log(listId + " deleted: " + item.textContent);
        item.remove();
    });

    saveList(listId);
}

/* ---------- SELECT ITEM ---------- */
document.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("highlight");
        console.log("Item selected: " + e.target.textContent);
    }
});

/* ---------- DRAG & DROP ---------- */
let dragged;

document.addEventListener("dragstart", e => {
    if (e.target.tagName === "LI") {
        dragged = e.target;
    }
});

document.addEventListener("dragover", e => {
    e.preventDefault();
});

document.addEventListener("drop", e => {
    if (e.target.tagName === "LI") {
        e.target.parentNode.insertBefore(dragged, e.target);
        console.log("Item reordered");
        saveAll();
    }
});

/* ---------- EDUCATION ---------- */
function addEducation() {
    const div = document.getElementById("education");
    const p = document.createElement("p");
    p.contentEditable = true;
    p.innerText = "School | Course | Year";

    div.appendChild(p);
    console.log("Education added");
}

/* ---------- LOCAL STORAGE ---------- */
function saveList(id) {
    const items = [...document.querySelectorAll(`#${id} li`)]
        .map(li => li.textContent);
    localStorage.setItem(id, JSON.stringify(items));
}

function saveAll() {
    saveList("skills");
    saveList("hobbies");
}

/* ---------- LOAD DATA ---------- */
window.onload = () => {
    if (localStorage.getItem("profilePic"))
        profilePic.src = localStorage.getItem("profilePic");

    ["name", "bio"].forEach(id => {
        if (localStorage.getItem(id))
            document.getElementById(id).innerText = localStorage.getItem(id);
    });

    ["skills", "hobbies"].forEach(id => {
        const data = JSON.parse(localStorage.getItem(id));
        if (data) {
            const list = document.getElementById(id);
            list.innerHTML = "";
            data.forEach(item => {
                const li = document.createElement("li");
                li.textContent = item;
                li.draggable = true;
                list.appendChild(li);
            });
        }
    });
};

/* ---------- RESET ---------- */
function resetData() {
    localStorage.clear();
    location.reload();
    console.log("Data reset");
}