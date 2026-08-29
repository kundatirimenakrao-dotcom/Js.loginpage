// Get elements from HTML

const loginButton = document.getElementById("loginButton");

const email = document.getElementById("email");

const password = document.getElementById("password");

const registerLink = document.getElementById("registerLink");


// ===============================
// LOGIN BUTTON
// ===============================

loginButton.addEventListener("click", function () {

    // Get entered values

    const emailValue = email.value.trim();

    const passwordValue = password.value.trim();


    // Check email

    if (emailValue === "") {

        alert("Please enter your Email ID.");

        email.focus();

        return;
    }


    // Check password

    if (passwordValue === "") {

        alert("Please enter your Password.");

        password.focus();

        return;
    }


    // Check email format

    if (!emailValue.includes("@")) {

        alert("Please enter a valid Email ID.");

        email.focus();

        return;
    }


    // Login successful message

    alert("Login successful!");

});


// ===============================
// REGISTER LINK
// ===============================

registerLink.addEventListener("click", function (event) {

    event.preventDefault();

    alert("Register page will open here.");

});