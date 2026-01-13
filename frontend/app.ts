interface User {
    id?: number;
    name: string;
    email: string;
    phone: string | null;
    country: string | null;
}

const API_URL = "http://localhost:8080/servlet-crud/uri/admin";

const userIdInput = document.getElementById("userId") as HTMLInputElement;
const nameInput = document.getElementById("name") as HTMLInputElement;
const emailInput = document.getElementById("email") as HTMLInputElement;
const phoneInput = document.getElementById("phone") as HTMLInputElement;
const countryInput = document.getElementById("country") as HTMLInputElement;
const saveBtn = document.getElementById("saveBtn") as HTMLButtonElement;
const resetBtn = document.getElementById("resetBtn") as HTMLButtonElement;
const userList = document.getElementById("userList") as HTMLUListElement;

// Load all users
async function loadUsers() {
    const res = await fetch(API_URL);
    const users: User[] = await res.json();
    renderUsers(users);
}

// Render users as list
function renderUsers(users: User[]) {
    userList.innerHTML = "";
    users.forEach(user => {
        const li = document.createElement("li");
        li.textContent = `${user.name} (${user.email},${user.phone},${user.country}) `;
        
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => fillForm(user));

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => deleteUser(user.id!));

        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        userList.appendChild(li);
    });
}

// Fill form for editing
function fillForm(user: User) {
    userIdInput.value = user.id?.toString() || "";
    nameInput.value = user.name;
    emailInput.value = user.email;
    phoneInput.value = user.phone;
    countryInput.value = user.country;
}

// Reset form
resetBtn.addEventListener("click", () => {
    userIdInput.value = "";
    nameInput.value = "";
    emailInput.value = "";
    phoneInput.value = "";
    countryInput.value = "";
});

// Save (Create or Update)
document.getElementById("userForm")!.addEventListener("submit", async e => {
    e.preventDefault();
    const id = userIdInput.value ? parseInt(userIdInput.value) : undefined;
    const user: User = { id, name: nameInput.value, email: emailInput.value, phone: phoneInput.value, country: countryInput.value };

    if (id) {
        // Update
        await fetch(API_URL, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        });
    } else {
        // Create
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        });
    }

    resetBtn.click();
    loadUsers();
});

// Delete user
async function deleteUser(id: number) {
    await fetch(`${API_URL}?id=${id}`, { method: "DELETE" });
    loadUsers();
}

// Initial load
loadUsers();
