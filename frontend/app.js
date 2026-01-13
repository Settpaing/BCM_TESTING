var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const API_URL = "http://localhost:8080/servlet-crud/uri/admin";
const userIdInput = document.getElementById("userId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const saveBtn = document.getElementById("saveBtn");
const resetBtn = document.getElementById("resetBtn");
const userList = document.getElementById("userList");
// Load all users
function loadUsers() {
    return __awaiter(this, void 0, void 0, function* () {
        const res = yield fetch(API_URL);
        const users = yield res.json();
        renderUsers(users);
    });
}
// Render users as list
function renderUsers(users) {
    userList.innerHTML = "";
    users.forEach(user => {
        const li = document.createElement("li");
        li.textContent = `${user.name} (${user.email},${user.phone}) `;
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => fillForm(user));
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => deleteUser(user.id));
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        userList.appendChild(li);
    });
}
// Fill form for editing
function fillForm(user) {
    var _a;
    userIdInput.value = ((_a = user.id) === null || _a === void 0 ? void 0 : _a.toString()) || "";
    nameInput.value = user.name;
    emailInput.value = user.email;
    phoneInput.value = user.phone;
}
// Reset form
resetBtn.addEventListener("click", () => {
    userIdInput.value = "";
    nameInput.value = "";
    emailInput.value = "";
    phoneInput.value = "";
});
// Save (Create or Update)
document.getElementById("userForm").addEventListener("submit", (e) => __awaiter(this, void 0, void 0, function* () {
    e.preventDefault();
    const id = userIdInput.value ? parseInt(userIdInput.value) : undefined;
    const user = { id, name: nameInput.value, email: emailInput.value, phone: phoneInput.value };
    if (id) {
        // Update
        yield fetch(API_URL, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        });
    }
    else {
        // Create
        yield fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        });
    }
    resetBtn.click();
    loadUsers();
}));
// Delete user
function deleteUser(id) {
    return __awaiter(this, void 0, void 0, function* () {
        yield fetch(`${API_URL}?id=${id}`, { method: "DELETE" });
        loadUsers();
    });
}
// Initial load
loadUsers();
