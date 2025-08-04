let myForm = document.getElementById("login");
let exit = document.getElementById("btn-exit");
let form = document.getElementById("form-login");
let username = document.getElementById("username");
let password = document.getElementById("password");
let verity = document.getElementById("verify");

function Login() {
    document.getElementById("login").style.display = "flex";
}

exit.addEventListener("click", () => {
    myForm.style.display = "none";
    username.placeholder = "username";
    username.value = "";
    username.style.borderColor = "#8095fd41";
    password.placeholder = "Password";
    password.value = "";
    password.style.borderColor = "#8095fd41";
    verity.placeholder = "Comfirm Password";
    verity.value = "";
    verity.style.borderColor = "#8095fd41";
});
document.getElementById("dark-bg").addEventListener("click", () => {
    myForm.style.display = "none";
});
form.addEventListener("submit", (e) => {
    e.preventDefault();
    submit();
});
const submit = () => {
    const usernameValue = username.value.trim();
    const passwordValue = password.value.trim();
    const verifyValue = verify.value.trim();
    if (usernameValue === "") {
        username.style.borderColor = "red";
        username.placeholder = "Incorrect Username";
    }
    else {
        username.style.borderColor = "green";
    }
    if (passwordValue === ""){
        password.style.borderColor = "red";
        password.placeholder = "Incorrect Password";
    }
    else if (passwordValue.length < 8){
        password.style.borderColor = "red";
        password.placeholder = "Password must be at least 8 character.";
        password.value = "";
    }
    else {
        password.style.borderColor = "green";
    }
    if (verifyValue === ""){
        verity.style.borderColor = "red";
        verity.placeholder = "Please confirm your password";
    }
    else if (verifyValue != passwordValue) {
        verity.style.borderColor = "red";
        verity.placeholder = "Passwords doesn't match";
        password.value = "";
    }
    else {
        verify.style.borderColor = "green";
    }
}
