export function obtenerPacientes(){

    return JSON.parse(localStorage.getItem("pacientes")) || [];

}

export function guardarPacientes(pacientes){

    localStorage.setItem(
        "pacientes",
        JSON.stringify(pacientes)
    );

}