const form = document.getElementById("loginForm");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const nombre = document.getElementById("nombre").value;

    sessionStorage.setItem("nutriologo", nombre);

    window.location.href = "../dashboard.html";

});