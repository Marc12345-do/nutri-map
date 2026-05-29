import {
    obtenerPacientes
} from "./storage.js";

const form = document.getElementById("consultaForm");

const tabla = document.getElementById("tablaConsultas");

const select = document.getElementById("pacienteSelect");

let consultas =
    JSON.parse(localStorage.getItem("consultas")) || [];

let pacientes = obtenerPacientes();

let editandoId = null;

cargarPacientes();

renderConsultas();

function cargarPacientes(){

    pacientes.forEach((paciente) => {

        select.innerHTML += `

            <option value="${paciente.id}">
                ${paciente.nombre}
            </option>

        `;

    });

}

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const consulta = {

        idConsulta: editandoId || Date.now(),

        pacienteId: Number(select.value),

        fecha: document.getElementById("fecha").value,

        hora: document.getElementById("hora").value,

        evolucion:
            document.getElementById("evolucion").value,

        plan:
            document.getElementById("plan").value

    };

    if(editandoId){

        consultas = consultas.map((c) =>
            c.idConsulta === editandoId
                ? consulta
                : c
        );

        editandoId = null;

        document.getElementById("btnGuardar")
            .textContent = "Guardar Consulta";

    } else {

        consultas.push(consulta);

    }

    localStorage.setItem(
        "consultas",
        JSON.stringify(consultas)
    );

    renderConsultas();

    form.reset();

});

function renderConsultas(){

    tabla.innerHTML = "";

    consultas.sort((a,b) => {

        return new Date(b.fecha + " " + b.hora)
            - new Date(a.fecha + " " + a.hora);

    });

    consultas.forEach((consulta) => {

        const paciente = pacientes.find(
            p => p.id === consulta.pacienteId
        );

        tabla.innerHTML += `

            <tr>

                <td>${paciente?.nombre}</td>

                <td>${consulta.fecha}</td>

                <td>${consulta.hora}</td>

                <td>${consulta.evolucion}</td>

                <td>${consulta.plan}</td>

                <td>

                    <button
                        onclick="editarConsulta(${consulta.idConsulta})"
                    >
                        Editar
                    </button>

                </td>

            </tr>

        `;

    });

}

window.editarConsulta = function(id){

    const consulta = consultas.find(
        c => c.idConsulta === id
    );

    editandoId = id;

    select.value = consulta.pacienteId;

    document.getElementById("fecha").value =
        consulta.fecha;

    document.getElementById("hora").value =
        consulta.hora;

    document.getElementById("evolucion").value =
        consulta.evolucion;

    document.getElementById("plan").value =
        consulta.plan;

    document.getElementById("btnGuardar")
        .textContent = "Guardar Cambios";

}
