document.getElementById("form").addEventListener("submit", (e) => {
    e.preventDefault();


    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let age = document.getElementById("age").value;
let mobile = document.getElementById("mobile").value;

    let result = document.getElementById("result");


    if (!name || !email || !password || !age || !mobile) {
        result.textContent = "All field are required"
        return;

    }


    if (!email.includes("@") || !email.includes(".")) {
        result.textContent = "enter valid email"
        return
    }

if (password.length < 6) {
    result.textContent = "Password must be at least 6 characters";
    return;
}

    if (isNaN(age)) {
        result.innerHTML = "Age must be numeric";
        return;
    }

    result.textContent="registration successful"


   
}

)