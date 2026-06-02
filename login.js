function login() {

    let username = document.getElementById("username").value;

    let password = document.getElementById("password").value;

    // Get saved password
    let savedPassword = localStorage.getItem(username);

    if(savedPassword === password) {

        localStorage.setItem("loggedInUser", username);

        window.location.href = "index.html";
    }
    else {

        alert("Invalid Username or Password!");
    }
}
    

         
