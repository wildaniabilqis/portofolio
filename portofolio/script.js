const form = document.getElementById('loginform');
const errorMsg = document.getElementById('errorMsg');

if (form) {
    form.addEventListener("submit", function(e){
        e.preventDefault();

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        if (username === "bilqis" && password === "bibel") {
           localStorage.setItem("isLoggedIn", "true");
           window.location.href = "dashboard.html";
        } else {
            errorMsg.textContent = "*Login ulang";
        }
    });
}