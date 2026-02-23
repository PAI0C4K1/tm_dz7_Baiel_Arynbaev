const inputEmail = document.querySelector("#email")
const inputPassword = document.querySelectorAll(".password")

const btnSignUp = document.querySelector(".signUp")
const btnSignIn = document.querySelector(".signIn")

class User {
    constructor(login, password, username) {
        this.login = login;
        this.password = password;
        this.username = username;
    }
}

let users = JSON.parse(localStorage.getItem("users")) || [
    new User("evgenidmitrievich@gmail.com", "geeksTop", "Admin")
];
if (btnSignUp) {
    btnSignUp.onclick = () => {
        const email = inputEmail.value.trim().toLowerCase();

        const password = inputPassword[0].value.trim();
        const acceptPassword = inputPassword[1].value.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email || !password || !acceptPassword) {
            Swal.fire({
                width: "500px",
                title: "Oops something is wrong...",
                text: "Check the written text again, do not left empty rows!",
                icon: "error",
                background: "#333333",
                color: "#ffffff",
                confirmButtonColor: "#444444"
            });
            return;
        }

        if (!emailRegex.test(email)) {
            Swal.fire({
                icon: "error",
                title: "Invalid email format",
                text: "Example: something@gmail.com",
                background: "#1e1e1e",
                width: "500px",
                color: "#fff"
            });
            return;
        }

        if (password.length < 8) {
            Swal.fire({
                width: "500px",
                icon: "warning",
                title: "Short as ants live",
                text: "Password must be at least 8 characters long",
                background: "#1e1e1e",
                color: "#fff",
                confirmButtonColor: "#444"
            });
            return;
        }

        if (password !== acceptPassword) {
            Swal.fire({
                width: "500px",
                title: "Oops hmm something must be wrong...",
                text: "Check the written password, be more attentive next time",
                icon: "error",
                background: "#444",
                color: "#ffffff",
                confirmButtonColor: "#444"
            });
            return;
        }
        
        const existingUser = users.find(user => user.login === email);

        if (existingUser) {
            Swal.fire({
                icon: "error",
                title: "User already exists",
                text: "Uhh i don't support twins, nothing can't be ideal",
                background: "#333333",
                width: "500px",
                color: "#fff",
                confirmButtonColor: "#444"
            });
            return;
        }

        const username = email.split("@")[0];

        const newUser = new User(email, password, username);
        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        Swal.fire({
            icon: "success",
            width: "500px",
            title: "I am B3vN0",
            text: "Nice to meet you, " + username + "!",
            background: "#333333",
            color: "#fff",
            confirmButtonColor: "#444444"
        });

    }
}





if (btnSignIn) {
    btnSignIn.onclick = () => {

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const email = inputEmail.value.trim().toLowerCase();
        const password = inputPassword[0].value.trim();

        if (!email || !password) {
            Swal.fire({
                icon: "error",
                title: "Missing data",
                text: "Enter email and password",
                background: "#333333",
                color: "#fff"
            });
            return;
        }

        const foundUser = users.find(user =>
            user.login === email && user.password === password
        );

        if (foundUser) {

            localStorage.setItem("currentUser", JSON.stringify(foundUser));

            Swal.fire({
                icon: "success",
                title: "Welcome, " + foundUser.username + "!",
                text: "You successfully logged in!",
                background: "#333333",
                color: "#fff"
            }).then(() => {
                window.location.href = "afterSignPage.html";
            });
        } else {
            Swal.fire({
                icon: "error",
                title: "User not found",
                text: "Incorrect login or password",
                background: "#333333",
                color: "#fff"
            });
        }
    }
};

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (window.location.pathname.includes("afterSignPage.html")) {
    if (!currentUser) {
        window.location.href = "login.html";
    } else {
        document.querySelector(".username").textContent = currentUser.username;
    }

    document.querySelector(".logout").onclick = () => {
        localStorage.removeItem("currentUser");
        window.location.href = "login.html";
    };
}