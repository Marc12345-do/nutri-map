const usuario = sessionStorage.getItem("nutriologo");

if(!usuario){
    window.location.href = "../index.html";
}

document.getElementById("usuario").textContent =
    `Bienvenido ${usuario}`;

document.getElementById("logout")
.addEventListener("click", () => {

    sessionStorage.removeItem("nutriologo");

    window.location.href = "../index.html";

});
document.getElementById("btnPacientes")
?.addEventListener("click", () => {

    window.location.href = "../pacientes.html";

});

document.getElementById("btnConsultas")
?.addEventListener("click", () => {

    window.location.href = "../consultas.html";

});