function register() {
    let username = document.getElementById("newUsername").value;
    let password = document.getElementById("newPassword").value;

    if(username === "" || password === "") {
        alert("Please Fill All Fields!");
        return;
    }
    localStorage.setItem(username, password);
    alert("Registration Successful! you can now login.");
    window.location.href= "login.html";
}