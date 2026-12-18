

let users = []

const form = document.querySelector("#userForm");

const fullName = document.querySelector("#fullName");
const username = document.querySelector("#username");
const email = document.querySelector("#email");
const about = document.querySelector("#about");

const currentPassword = document.querySelector("#currentPassword");
const newPassword = document.querySelector("#newPassword");
const confirmPassword = document.querySelector("#confirmPassword");

const usersListHTML = document.querySelector("#usersListHTML");

form.addEventListener("submit", (e) => {
    e.preventDefault();

       const user = {
        name: fullName.value,
        username: username.value,
        email: email.value,
        about: about.value,
        currentPassword: currentPassword.value,
        newPassword: newPassword.value,
        confirmPassword: confirmPassword.value,
    };
    

    users.push(user)
    renderUsers()
     console.log(users)
});

   function renderUsers() {
    usersListHTML.innerHTML = "";

    users.forEach((user, index) => {

        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${user.name}</td>
            <td>${new Date().toLocaleDateString()}</td>
            <td>Active</td>
            <td>
                <button class="btn btn-sm btn-outline-secondary">
                    Edit
                </button>

                <button class="btn btn-sm btn-outline-danger">
                    Delete
                </button>
            </td>
        `;

        usersListHTML.appendChild(tr);
        window.localStorage.setItem(usersListHTML)
    });
}
