import {
    calcularIMC,
    diagnosticoIMC
} from "./imc.js";

import {
    obtenerPacientes,
    guardarPacientes
} from "./storage.js";

const form = document.getElementById("pacienteForm");

const tabla = document.getElementById("tablaPacientes");

const select = document.getElementById("pacienteSelect");

let pacientes = obtenerPacientes();

renderPacientes();

cargarPacientesSelect();

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const nombre = document.getElementById("nombre").value;

    const edad = Number(
        document.getElementById("edad").value
    );

    const peso = Number(
        document.getElementById("peso").value
    );

    const altura = Number(
        document.getElementById("altura").value
    );

    const imc = calcularIMC(peso, altura);

    const diagnostico = diagnosticoIMC(imc);

    const paciente = {

        id: Date.now(),

        nombre,
        edad,
        peso,
        altura,
        imc,
        diagnostico

    };

    pacientes.push(paciente);

    guardarPacientes(pacientes);

    renderPacientes();

    cargarPacientesSelect();

    form.reset();

});

function renderPacientes(){

    tabla.innerHTML = "";

    pacientes.forEach((paciente) => {

        tabla.innerHTML += `

            <tr>

                <td>${paciente.nombre}</td>

                <td>${paciente.edad}</td>

                <td>${paciente.peso}</td>

                <td>${paciente.altura}</td>

                <td>${paciente.imc}</td>

                <td>${paciente.diagnostico}</td>

            </tr>

        `;

    });

}

function cargarPacientesSelect(){

    select.innerHTML = `

        <option value="">
            Selecciona paciente
        </option>

    `;

    pacientes.forEach((paciente) => {

        select.innerHTML += `

            <option value="${paciente.id}">
                ${paciente.nombre}
            </option>

        `;

    });

}

document.getElementById("btnEliminarPacientes")
.addEventListener("click", () => {

    const confirmar = confirm(
        "¿Seguro que deseas eliminar TODOS los datos?"
    );

    if(confirmar){

        pacientes = [];

        localStorage.removeItem("pacientes");

        tabla.innerHTML = "";

        localStorage.removeItem("consultas");

        const tablaConsultas =
            document.getElementById("tablaConsultas");

        tablaConsultas.innerHTML = "";

        select.innerHTML = `

            <option value="">
                Selecciona paciente
            </option>

        `;

    }

});