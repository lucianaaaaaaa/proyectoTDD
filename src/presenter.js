import Tarifa from "./tarifa";

const tarifa = new Tarifa();

document.getElementById("ticket-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const perdido = document.getElementById("ticket-perdido").value === "true";
    const resultado = tarifa.indicarPerdido(perdido);

    document.getElementById("resultado-ticket").innerText = resultado;

    if (perdido) {
        const penalidad = tarifa.mostrarPenalidad();
        document.getElementById("resultado-penalidad").innerText = `Penalidad: ${penalidad}`;
        document.getElementById("hora-ingreso-section").style.display = "none"; 
    } else {
        document.getElementById("resultado-penalidad").innerText = ""; 
        document.getElementById("hora-ingreso-section").style.display = "block"; 
        document.getElementById("hora-salida-section").style.display = "block";
        document.getElementById("tarifa-base-section").style.display = "block";
        document.getElementById("tarifa-nocturna-section").style.display = "block";
    }
});

document.getElementById("registrar-hora-ingreso").addEventListener("click", () => {
    const hora = document.getElementById("hora-ingreso").value; 
    const mensaje = tarifa.registrarHoraIngreso(hora);
    document.getElementById("resultado-hora-ingreso").innerText = mensaje;
});

document.getElementById("registrar-hora-salida").addEventListener("click", () => {
    const hora = document.getElementById("hora-salida").value; 
    const mensaje = tarifa.registrarHoraSalida(hora);
    document.getElementById("resultado-hora-salida").innerText = mensaje;
});

document.getElementById("calcular-tarifa-base").addEventListener("click", () => {
    const mensaje = tarifa.calcularTarifaBase();
    document.getElementById("resultado-tarifa-base").innerText = mensaje;
});

document.getElementById("calcular-tarifa-nocturna").addEventListener("click", () => {
    const mensaje = tarifa.calcularTarifaNocturna();
    document.getElementById("resultado-tarifa-nocturna").innerText = mensaje;
});
